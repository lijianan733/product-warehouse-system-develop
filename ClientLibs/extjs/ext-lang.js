(function() {
	var scripts = document.getElementsByTagName('script'), scriptSrc, match, path;
	for ( i = 0, ln = scripts.length; i < ln; i++) {
		scriptSrc = scripts[i].src;
		match = scriptSrc.match(/ext-lang\.js$/);
		if (match) {
			path = scriptSrc.substring(0, scriptSrc.length - match[0].length);
			break;
		}
	}
	var selectLangurage = Ext.util.Cookies.get('lang');
	if (selectLangurage == 'zh' || Ext.isEmpty(selectLangurage)) {
        var lang = 'zh_CN';
		document.write('<script type="text/javascript" charset="UTF-8" src="' + path + 'locale/ext-lang-' + lang + '.js"></script>');
	} else {
		document.write('<script type="text/javascript" charset="UTF-8" src="' + path + 'locale/ext-lang-' + selectLangurage + '.js"></script>');
	}
})();
