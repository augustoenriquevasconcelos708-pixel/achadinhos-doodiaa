CREATE OR REPLACE FUNCTION public.track_visit(_session_id text, _stage text, _path text, _referrer text DEFAULT ''::text, _scroll integer DEFAULT 0, _seconds integer DEFAULT 0, _device text DEFAULT ''::text, _utm jsonb DEFAULT '{}'::jsonb)
 RETURNS void
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
DECLARE rank integer := CASE _stage WHEN 'pagamento' THEN 4 WHEN 'checkout' THEN 3 WHEN 'carrinho' THEN 2 ELSE 1 END;
BEGIN
  INSERT INTO public.analytics_sessions(session_id,visitor_id,entry_path,referrer,max_stage,stage_rank,max_scroll,seconds,device,attribution)
  VALUES(_session_id,_session_id,left(_path,300),left(_referrer,300),_stage,rank,least(100,greatest(0,_scroll)),greatest(0,_seconds),left(_device,40),_utm)
  ON CONFLICT(session_id) DO UPDATE SET
    last_seen=now(),
    max_stage=CASE WHEN rank>=analytics_sessions.stage_rank THEN _stage ELSE analytics_sessions.max_stage END,
    stage_rank=greatest(rank,analytics_sessions.stage_rank),
    max_scroll=greatest(least(100,_scroll),analytics_sessions.max_scroll),
    seconds=greatest(_seconds,analytics_sessions.seconds);
  INSERT INTO public.presence(session_id,stage,path,referrer,last_seen)
  VALUES(_session_id,_stage,left(_path,300),left(_referrer,300),now())
  ON CONFLICT(session_id) DO UPDATE SET stage=excluded.stage, path=excluded.path, last_seen=now();
END;
$function$;