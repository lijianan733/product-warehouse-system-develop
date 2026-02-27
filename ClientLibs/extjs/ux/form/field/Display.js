Ext.define('Ext.ux.form.field.Display', {
    extend: 'Ext.form.field.Display'
    , alias: 'widget.uxdisplayfield'
    , constructor: function (config) {
        var me = this;
        me.initConfig(config);
        me.callParent([config]);
    }
    , setValue: function (value) {
        var format = this.config.format;
        if (!Ext.isEmpty(format)) {
            if (Ext.isDate(value))
                value = Ext.util.Format.date(value, format)
            else if (Ext.isNumber(value))
                value = Ext.util.Format.number(value, format);
            else
                Ext.util.Format.format(format, value);
        }
        return this.callParent([value]);
    }
});