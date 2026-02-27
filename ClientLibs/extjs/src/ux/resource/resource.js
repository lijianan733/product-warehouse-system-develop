/**
 * @author qpp
 */
Ext.define('qpp.model.Resource', {
	extend : 'Ext.data.Model',
	fields : [ {
		name : 'name',
		type : 'string'
	}, {
		name : 'value',
		type : 'string'
	} ]
})
var initResource = function(resource) {
	var selectLanguage = Ext.util.Cookies.get('lang');
	if (selectLanguage == 'en') {
		return resource;
	} else {
		var store = top.resStore;
		if (!store)
			return;
		var keys = Ext.Object.getKeys(resource);

		Ext.each(keys, function(key) {
			var record = store.findRecord('name', key,0,false,true,true);

			if (record != null) {
				var value = record.get('value');
				resource[key] = value;
			}
		})
	}
}
