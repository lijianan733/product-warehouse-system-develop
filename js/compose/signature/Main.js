/**
 * Created by nan on 2020/7/20.
 */
Ext.onReady(function () {
    var controller = Ext.create("CGP.compose.signature.controller.Controller");
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('signature') + i18n.getKey('manage'),
        block: 'compose/signature',
        editPage: 'edit.html',
        listeners: {
            afterload: function (p) {
                controller.addCopyButton(p);
            }
        },
        gridCfg: {
            //store.js
            store: Ext.create("CGP.compose.signature.store.SignatureStore"),
            columns: [
                {
                    text: i18n.getKey('id'),
                    width: 90,
                    dataIndex: '_id',
                    itemId: 'id'
                },
                {
                    text: i18n.getKey('name'),
                    dataIndex: 'name',
                    flex: 1,
                    itemId: 'name'
                },
                {
                    text: i18n.getKey('contentSortOrderType'),
                    dataIndex: 'contentSortOrderType',
                    itemId: 'contentSortOrderType',
                    width: 200
                }, {
                    text: i18n.getKey('fillStrategy'),
                    dataIndex: 'fillStrategy',
                    itemId: 'fillStrategy',
                    width: 200
                }, {
                    text: i18n.getKey('emptyPlaceHolderFillStrategy'),
                    dataIndex: 'emptyPlaceHolderFillStrategy',
                    itemId: 'emptyPlaceHolderFillStrategy',
                    flex: 1
                }
            ]
        },
        filterCfg: {
            items: [
                {
                    id: 'gridcombo',
                    name: '_id',
                    xtype: 'numberfield',
                    hideTrigger: true,
                    isLike: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {
                    name: 'name',
                    xtype: 'textfield',
                    hideTrigger: true,
                    isLike: false,
                    fieldLabel: i18n.getKey('name'),
                    itemId: 'name'
                },
                {
                    xtype: 'combo',
                    itemId: 'contentSortOrderType',
                    name: 'contentSortOrderType',
                    fieldLabel: i18n.getKey('contentSortOrderType'),
                    store: Ext.create('Ext.data.Store', {
                        fields: ['value', 'displayName'],
                        data: [
                            {"value": "SEQUENCE", "displayName": i18n.getKey('SEQUENCE')},
                            {"value": "LOOP", "displayName": i18n.getKey('LOOP')}
                        ]
                    }),
                    editable: false,
                    displayField: 'displayName',
                    valueField: 'value'
                },
                {
                    xtype: 'combo',
                    itemId: 'fillStrategy',
                    name: 'fillStrategy',
                    editable: false,
                    fieldLabel: i18n.getKey('fillStrategy'),
                    store: Ext.create('Ext.data.Store', {
                        fields: ['value', 'displayName'],
                        data: [
                            {"value": "FULL", "displayName": i18n.getKey('FULL')},
                            {"value": "CENTER", "displayName": i18n.getKey('CENTER')}
                        ]
                    }),
                    displayField: 'displayName',
                    valueField: 'value'
                },
                {
                    xtype: 'combo',
                    itemId: 'emptyPlaceHolderFillStrategy',
                    name: 'emptyPlaceHolderFillStrategy',
                    editable: false,
                    fieldLabel: i18n.getKey('emptyPlaceHolderFillStrategy'),
                    store: Ext.create('Ext.data.Store', {
                        fields: ['value', 'displayName'],
                        data: [
                            {"value": "REPEAT", "displayName": i18n.getKey('REPEAT')},
                            {"value": "EMPTY", "displayName": i18n.getKey('EMPTY')}
                        ]
                    }),
                    displayField: 'displayName',
                    valueField: 'value'
                }
            ]
        }
    });
});
