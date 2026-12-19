/** Config text that still starts with "TODO:" has not been filled in and must not be shown. */
export const isPlaceholder = (text: string): boolean => text.startsWith('TODO:');
