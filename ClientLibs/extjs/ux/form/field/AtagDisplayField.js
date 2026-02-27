/**
 * @Description:文本可以点击跳转
 * @author nan
 * @date 2023/11/9
 */
Ext.define('Ext.ux.form.field.AtagDisplayField', {
    extend: 'Ext.form.field.Display',
    alias: 'widget.atag_displayfield',
    fieldCls: 'x-form-display-field atag_display',
    clickHandler: null,
    tooltip: '查看配置',
    initComponent: function () {
        var me = this;
        me.callParent();
        me.on('afterrender', function () {
            me.el.dom.setAttribute('data-qtip', me.tooltip);
            me.inputEl.on('click', function (params) {
                me?.clickHandler(me);
            })
        });
    }
})
;