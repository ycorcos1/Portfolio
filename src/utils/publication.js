// The release build stamps its own versioned files into index.html.
export const email = process.env.REACT_APP_CONTACT_EMAIL || "ycorcos26@gmail.com";
export const publications = document.querySelector('meta[name="publications"]')?.content;
export const resumePDF = publications && publications + "/Yahav-Corcos-Resume.pdf";
