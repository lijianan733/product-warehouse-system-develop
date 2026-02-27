Ext.define('Ext.ux.form.field.I18nDisplay', {
    extend: 'Ext.form.field.Display',
    alias: 'widget.i18ndisplay',

    localeCookieKey: 'locales',
    constructor: function (config) {
        var me = this;
        me.initConfig(config);
        me.callParent([config]);

        me.setValue(me.getTemplate(config.id || me.id));

    },
    setValue: function (value) {
        var me = this;
        if (Ext.isEmpty(value))
            return;
        if (Ext.isString(value)) {
            try {
                value = Ext.JSON.decode(value);
            } catch (e) {
                return me.callParent([value]);
            }
        }
        if (Ext.isObject(value)) {
            var keys = Ext.Object.getKeys(value);
            Ext.Array.each(keys, function (key) {
                me[key].setValue(value[key]);
            })
        }

    },
    getValue: function () {
        var me = this;
        var value = {};

        Ext.Array.each(me.keys, function (key) {
            value[key] = me[key].getValue();
        })

        return Ext.JSON.encode(value);
    },
    getTemplate: function (id) {
        return '<div id="' + id + 'content"></div>'
    },

    getLocales: function () {
        var me = this;

        var locales = Ext.util.Cookies.get(me.localeCookieKey);

        if (Ext.isEmpty(locales)) {
            return [];
        }

        var arr = locales.split(',');
        return arr;

    },
    onRender: function () {
        this.callParent(arguments);
        this.generateFieldSet();
    },
    isValid : function(){
    	var me = this;
    	return  me["default"].isValid();
    },
    validate: function() {
        var me = this,
            isValid = me.isValid();
        if (isValid !== me.wasValid) {
            me.wasValid = isValid;
            me.fireEvent('validitychange', me, isValid);
        }
        return isValid;
    },
    getErrors : function(value){
    	var me = this;
    	return me.errorsText;
    },
    generateFieldSet: function () {

        var me = this;

        var locales = me.getLocales();
        me.keys = [];
        var items = [];
        Ext.Array.each(locales, function (locale) {

            me[locale] = Ext.widget({
                xtype: 'textfield',
                fieldLabel: locale,
                labelWidth: 60,
                width : 275,
                renderTo: document.getElementById(me.id + 'content')
            });
            if(locale == "default"){
            	me[locale].allowBlank = false;
            }
            me.keys.push(locale);
            items.push(me[locale]);
        });

        Ext.widget({
            xtype: 'fieldset',
            border: false,
            defaults: {
                anchor: '100%'
            },
            layout: 'anchor',
            items: items,
            renderTo: document.getElementById(me.id + 'content')
        });

    }
});