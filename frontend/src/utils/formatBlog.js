export const getWordCount = (content) => {
  if (!content || !content.trim()) return 0;
  return content.trim().split(/\s+/).length;
};

export const getReadTimeMinutes = (content) => {
  const words = getWordCount(content);
  return Math.max(1, Math.ceil(words / 200));
};

export const getBlogExcerpt = (content) => {
  if (!content) return '';
  return content
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^>\s+/gm, '')
    .replace(/^[-*]\s+/gm, '')
    .replace(/^\d+\.\s+/gm, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
};
