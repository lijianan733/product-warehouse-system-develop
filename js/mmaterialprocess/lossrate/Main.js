/**
 * Created by nan on 2019/4/23.
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.lossrate.controller.Controller'
])
Ext.onReady(function () {
    var controller = Ext.create("CGP.mmaterialprocess.lossrate.controller.Controller");
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('materialLoss'),
        block: 'mmaterialprocess/lossrate',
        editPage: 'edit.html',
        gridCfg: {
            //store.js
            store: Ext.create('CGP.mmaterialprocess.lossrate.store.ProcessLossDescriptionStore', {
                autoLoad: true,
            }),
            frame: false,
            columnDefaults: {
                tdCls: 'vertical-middle',
                autoSizeColumn: true
            },
            hiddenButtons: ['delete', 'read', 'clear', 'sepQuery'],
            columns: [
                {
                    dataIndex: '_id',
                    text: i18n.getKey('id'),
                },
                {
                    dataIndex: 'description',
                    text: i18n.getKey('description'),
                },
                {
                    dataIndex: 'lossBase',
                    text: i18n.getKey('lossBase'),
                },
                {
                    dataIndex: 'lossRate',
                    flex: 1,
                    text: i18n.getKey('lossRate'),
                },

            ]
        },
        filterCfg: {
            items: [
                {
                    name: '_id',
                    xtype: 'textfield',
                    isLike: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {
                    name: 'description',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('description'),
                    itemId: 'description'
                },
            ]
        }
    });
});

