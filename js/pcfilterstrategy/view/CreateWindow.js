/**
 * @author xiu
 * @date 2023/7/11
 */
Ext.define('CGP.pcfilterstrategy.view.CreateWindow', {
    extend: 'Ext.window.Window',
    alias: 'widget.createWindow',
    title: i18n.getKey('window'),
    layout: 'fit',
    modal: true,
    constrain: true,
    autoScroll: true,
    initComponent: function () {
        var me = this;
        me.bbar = me.bottomBtn || {
            xtype: 'bottomtoolbar',
            saveBtnCfg: {
                text: i18n.getKey('submit'),
                handler: function (btn) {
                    var me = btn.ownerCt.ownerCt,
                        form = me.getComponent('form'),
                        formValue = form.getValue();

                    if (form.isValid()) {
                        console.log(formValue);
                    }
                }
            }
        }
        me.callParent();
    },
    getValue: function () {
        var me = this,
            form = me.getComponent('form');

        return form.getValue();
    },
    setValue: function (data) {
        var me = this,
            form = me.getComponent('form');

        return form.setValue(data);
    },
})