export const getRegistrations = uid => JSON.parse(localStorage.getItem(`regs-${uid}`) || '[]')
export const saveRegistrations = (uid, list) => localStorage.setItem(`regs-${uid}`, JSON.stringify(list))