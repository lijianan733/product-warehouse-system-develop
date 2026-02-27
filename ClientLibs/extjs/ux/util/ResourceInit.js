Ext.define('Ext.ux.util.ResourceInit', {
    localMapping: {},
    getKey: function (key) {
        var me = this;
        var selectLanguage = Ext.util.Cookies.get('lang');
        if (selectLanguage == 'en') {
            return key;
        } else {
            var store = top.resStore;
            if (!store)
                return;
            if (me.localMapping.hasOwnProperty(key)) {
                return me.localMapping[key];
            } else {
                var record = store.findRecord("name", key, 0, false, true, true);
                if (!Ext.isEmpty(record)) {
                    var value = record.get("value")
                    me.localMapping[key] = value;
                    return value;
                } else {
                    me.localMapping[key] = key;
                    return key;
                }
            }
        }
    }
})
