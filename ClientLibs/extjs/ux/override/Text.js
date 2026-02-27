/**
 * Created by nan on 2021/2/26
 */
Ext.define('Ext.ux.override.Text', {
    override: 'Ext.form.field.Text',
    /**
     * 获取值后的处理，之前没有配置对头和尾的空格的处理，
     * @param value
     * @returns {*}
     */
    processRawValue: function (value) {
        var me = this,
            stripRe = me.stripCharsRe,
            newValue;
        value = value.trim();
        if (stripRe) {
            newValue = value.replace(stripRe, '');
            if (newValue !== value) {
                me.setRawValue(newValue);
                value = newValue;
            }
        }
        return value;
    },
})