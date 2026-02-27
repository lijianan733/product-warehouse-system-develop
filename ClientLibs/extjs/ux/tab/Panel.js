/**
*i18n tab
*
*/
Ext.define('Ext.ux.tab.Panel', {
	extend: 'Ext.tab.Panel'
	, alias: 'widget.uxtab'
	
	, config: {
		//model name
		title: 'title',
		model: '',
		locales : [],
		i18nAttrs: [],
		formConfig: {xtype: 'uxform'}
	},
	constructor: function(config) {
		var me  = this;
		me.initConfig(config);
		me.callParent([config]);
	},
	
	initComponent: function() {
		
		var me = this;
		me.forms = [];
		//修改需要进行多语言的field名称
		Ext.Array.each(me.config.locales, function(locale, index) {
			var f = {};
			var i = 0;
			var items = [];
			f = Ext.Object.merge(f, me.config.formConfig);
			Ext.Array.each(f.items, function(item) {
				var i = {};
				items.push(Ext.merge(i, item));
			})
			f.items = items;
			f.title = f.title  + '['+locale+']';
			f.id = f.id + locale;
			
			for(; i < items.length; i ++) {
				if(Ext.Array.contains(me.config.i18nAttrs, items[i].name)) {
					items[i].name = items[i].name + '_' + locale;					
				}
			}
			me.forms.push(Ext.widget(f));
		});
			me.callParent();
			me.add(me.forms);
			if(me.config.data)
				me.setValuesByModel();
	},
	setValuesByModel: function() {
		var me = this;
		var data;
		if(arguments.length == 1 && Ext.isObject(arguments[0]))
			data = arguments[0];
		else {
			if(me.config.data)
				data = me.config.data;
			else
				throw new Error('No data set to form.')
		}
		
		if(data.modelName != me.formConfig.model) {
			throw new Error('data must be a instance of ' + me.formConfig.model);
		}
		
		Ext.Array.each(me.forms, function(form) {
			form.form.setValuesByModel(data);
		})
	},
	getValuesByModel: function() {
		var me = this;
		var data = {};
		me.items.each(function(item) {
			var m = item.form.getValuesByModel(me.formConfig.model);
			Ext.Array.each(me.config.i18nAttrs,function(attr) {
				m[attr] = Ext.JSON.decode(m[attr]);
			})
			data = Ext.merge(data, m);
		});
		
		Ext.Array.each(me.config.i18nAttrs,function(attr) {
				data[attr] = Ext.JSON.encode(data[attr]);
			})
		return data;
	}

})