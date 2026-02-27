Ext.define("Ext.ux.form.ConfigPanel",{

	extend : 'Ext.form.Panel',
	alias : 'widget.configpanel',
	pageText: {
        'Save':'Save',
		'Reset':'Reset'
    },
    config: {
    	store : false,
        items: {},
        tbarCfg: {},
        groupId : false,
        websiteId: false
    },
    constructor: function (config) {
        var me = this;
        
        initResource(me.pageText);
        me.initConfig(config);
        config = Ext.merge({
            layout:{
				type: 'table',
				columns: 1
			}
        }, config);
        me.callParent([config]);
    },
    initComponent: function () {
        var me = this;
      
        me.config.tbarCfg = Ext.merge({
            items:[{
				itemId: 'btnSave', 
				text: me.pageText.Save, 
				iconCls: 'icon_save',
				style: {
	            	marginLeft: '15px'
	        	},
	        	handler: function(){
	        		var values = Ext.Object.getValues(page.getValues());
					var fields = page.getForm().getFields().items;
					for(var i = 0; i < fields.length; i++) {
						store.getAt(fields[i].itemId).set('value',fields[i].getValue());
					}
					store.sync();
					Ext.MessageBox.alert('info', 'modify success!');
	        	}
			},{
				itemId: 'btnReset', 
				text: me.pageText.Reset, 
				iconCls: 'icon_reset', 
				handler: function(){
					var values = [];
					var store = me.config.store;
					for(var i = 0;i<(store.getCount()); i++ ) {
						var conf = store.getAt(i);
						var id = conf.get('id');
						var value = conf.get('value');
						values.push({
							id: id,
							value: value
						});
					}
					me.getForm().setValues(values);
				}
			}]
            
        }, me.config.tbarCfg);
        me.toolbar = Ext.create('Ext.toolbar.Toolbar', me.config.tbarCfg);
		

        me.config= Ext.merge({
            tbar: me.toolbar
        }, me.config);
        
        me.config.store.load({
			params: {groupId: me.config.groupId,website:me.config.websiteId},
			callback : function(records, options, success) {
				for ( var i = 0; i < records.length; i++) {
					var value = records[i].get('value');
					var key = records[i].get('key');
					console.log(value + key + title);
					
					var textfield = new Ext.form.field.Text({
						fieldLabel : records[i].get('title'),
						id : records[i].get('id'),
						name : records[i].get('key'),
						itemId : i
					});

					textfield.setValue(config.get('value'));
					
					me.add(textfield);
				}
			}
        });
        me.callParent();
    }
});