/* Image paths in one place. */
window.DKE = window.DKE || {};
DKE.asset = function (name) {
  return { cover:"assets/cover.png", shot:"assets/screenshot-chapter.png" }[name];
};
