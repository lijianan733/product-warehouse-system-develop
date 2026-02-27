/**
 * @author xiu
 * @date 2023/11/24
 */
Ext.define('CGP.attributechange.view.CreateWindow', {
    extend: 'Ext.window.Window',
    alias: 'widget.createWindow',
    title: i18n.getKey('window'),
    width: 450,
    layout: 'fit',
    formConfig: null,
    bbarConfig: null,
    modal: true,
    constrain: true,
    autoScroll: true,
    initComponent: function () {
        var me = this;
        me.items = [
            Ext.Object.merge({
                xtype: 'errorstrickform',
                itemId: 'form',
                defaults: {
                    margin: '10 25 5 25',
                    allowBlank: false,
                },
                items: []
            }, me.formConfig)
        ];
        me.bbar = Ext.Object.merge({
            xtype: 'bottomtoolbar',
            saveBtnCfg: {
                text: i18n.getKey('submit'),
                handler: function (btn) {
                    var me = btn.ownerCt.ownerCt,
                        form = me.getComponent('form'),
                        formValue = form.getValue();

                    if (form.isValid()) {
                        me.close();
                    }
                }
            }
        },me.bbarConfig);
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