/* Expands the compact docs/forms-catalog.json rows into the form objects browse.html uses.
   Row: [filePath, title, questionCount, typeMask, snippet(, 0 when no XLSForm)] */
(function (root) {
  function expandCatalog(catalog) {
    var types = catalog.types || [];
    return (catalog.forms || []).map(function (r) {
      var filePath = r[0];
      var parts = filePath.split('/');
      var base = parts[parts.length - 1];
      var isYaml = /\.yaml$/.test(filePath);
      var mask = r[3] || 0;
      return {
        id: isYaml ? base.slice(0, -5) : base,
        title: r[1],
        category: parts[0],
        filePath: filePath,
        xlsxPath: isYaml ? filePath.slice(0, -5) + '.xlsx' : filePath,
        questionCount: r[2],
        language: 'en',
        questionTypes: types.filter(function (_, i) { return (mask >> i) & 1; }),
        hasXlsForm: r.length < 6 || r[5] !== 0,
        hasHelp: true,
        helpSnippet: r[4] || ''
      };
    });
  }
  root.GICCatalog = { expandCatalog: expandCatalog };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.GICCatalog;
})(typeof window !== 'undefined' ? window : globalThis);
