/**
 * @author xiu
 * @date 2023/11/24
 */
Ext.define('CGP.attributechange.view.CreateGridPage', {
    extend: 'Ext.ux.ui.GridPage',
    alias: 'widget.createGridPage',
    store: null,
    block: 'attributechange',
    editPage: 'edit.html',
    i18nblock: i18n.getKey('attributechange'),
    initComponent: function () {
        var me = this,
            controller = Ext.create('CGP.attributechange.controller.Controller');

        me.config = {
            block: me.block,
            gridCfg: {
                store: me.store,
                editActionHandler: function (grid, rowIndex, colIndex) {
                    controller.createInfluencePrompt(123,function (){

                    })
                },
                deleteActionHandler: function (grid, rowIndex, colIndex) {
                    JSOpen({
                        id: 'change_list',
                        url: path + 'partials/attributechange/changeList.html',
                        title: i18n.getKey('变更操作列表'),
                        refresh: true
                    });
                },
                columns: [
                    {
                        text: i18n.getKey('id'),
                        width: 120,
                        dataIndex: 'id',
                        sortable: true
                    }
                ]
            },
            filterCfg: {
                items: [
                    {
                        xtype: 'numberfield',
                        name: '_id',
                        itemId: '_id',
                        hideTrigger: true,
                        isLike: false,
                        fieldLabel: i18n.getKey('id'),
                    }
                ]
            }
        }
        me.callParent();
    },
    constructor: function (config) {
        var me = this;
        me.initConfig(config);
        me.callParent([config]);
    },
})