/**
 * @author xiu
 * @date 2023/11/24
 */
Ext.define('CGP.attributechange.view.CreateEditPage', {
    extend: 'Ext.ux.ui.EditPage',
    alias: 'widget.createEditPage',
    block: 'attributechange',
    gridPage: 'main.html',
    initComponent: function () {
        var me = this,
            controller = Ext.create('CGP.attributechange.controller.Controller');
        me.config = {
            block: me.block,
            formCfg: {
                model: 'CGP.attributechange.model.AttributechangeModel',
                remoteCfg: false,
                layout: 'vbox',
                items: [
                    {
                        xtype: 'textfield',
                        name: 'id',
                        itemId: 'id',
                        hidden: true,
                        fieldLabel: i18n.getKey('id'),

                    },
                ]
            },
            diyGetValue: function () {
                var me = this,
                    items = me.items.items,
                    result = {};
                items.forEach(item => result[item.itemId] = item.diyGetValue ? item.diyGetValue() : item.getValue());
                return result;
            },
        }
        me.callParent();
    },
    constructor: function (config) {
        var me = this;
        me.initConfig(config);
        me.callParent([config]);
    },
})