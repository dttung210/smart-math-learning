// Prototype public read-only query. Every ancestor must be published.
export const PUBLIC_CATALOG_SQL = `SELECT c.id AS course_id,c.title AS course_title,
 ch.id AS chapter_id,ch.title AS chapter_title,l.id AS lesson_id,l.title AS lesson_title,
 t.id AS topic_id,t.title AS topic_title,v.id AS video_id,v.title AS video_title,
 v.drive_file_id,v.resource_key,v.duration_seconds
 FROM videos v JOIN topics t ON v.topic_id=t.id
 JOIN lessons l ON t.lesson_id=l.id JOIN chapters ch ON l.chapter_id=ch.id
 JOIN courses c ON ch.course_id=c.id
 WHERE c.status='published' AND ch.status='published' AND l.status='published'
 AND t.status='published' AND v.status='published' AND v.share_verified_at IS NOT NULL
 ORDER BY c.sort_order,c.id,ch.sort_order,ch.id,l.sort_order,l.id,t.sort_order,t.id,v.sort_order,v.id
 LIMIT ? OFFSET ?`;
