/**
 * @author xiu
 * @date 2023/12/8
 */
Ext.define('CGP.product.view.managerskuattribute.view.SelectDescription', {
    extend: 'CGP.common.commoncomp.QueryGrid',
    alias: 'widget.expressiontemplategrid',
    tbarCfg: null,
    idFilter: null,
    versionedAttributeId: null,
    initComponent: function () {
        var me = this,
            {idFilter, versionedAttributeId} = me,
            store = Ext.create("CGP.product.view.managerskuattribute.store.SelectDescriptionStore", {
                versionedAttributeId: versionedAttributeId,
            });
        me.gridCfg = {
            store: store,
            selType: 'simple',
            frame: false,
            editAction: false,
            deleteAction: false,
            columns: [
                {
                    text: i18n.getKey('id'),
                    sortable: false,
                    dataIndex: 'id',
                    width: 100
                },
                {
                    text: i18n.getKey('name'),
                    sortable: false,
                    dataIndex: 'name',
                    width: 150
                },
                {
                    text: i18n.getKey('code'),
                    sortable: false,
                    dataIndex: 'code',
                    width: 250,
                },
                {
                    text: i18n.getKey('selectType'),
                    sortable: false,
                    dataIndex: 'selectType',
                    width: 120,
                    renderer: function (value) {
                        var map = {
                            NON: '输入型',
                            SINGLE: '单选型',
                            MULTI: '多选型'
                        }
                        return map[value];
                    }
                },
                {
                    text: i18n.getKey('valueType'),
                    sortable: false,
                    dataIndex: 'valueType',
                    flex: 1
                },
            ],
        };
        me.filterCfg = {
            header: false,
            defaults: {
                isLike: false,
            },
            items: [
                {
                    xtype: 'numberfield',
                    name: 'id',
                    itemId: 'id',
                    hideTrigger: true,
                    fieldLabel: i18n.getKey('id'),
                },
                {
                    xtype: 'textfield',
                    name: 'name',
                    itemId: 'name',
                    fieldLabel: i18n.getKey('name'),
                },
                {
                    xtype: 'textfield',
                    name: 'code',
                    itemId: 'code',
                    fieldLabel: i18n.getKey('code'),
                },
                {
                    xtype: 'combo',
                    name: 'selectType',
                    itemId: 'selectType',
                    fieldLabel: i18n.getKey('selectType'),
                    editable: false,
                    store: {
                        fields: ['key', 'value'],
                        data: [
                            {key: '输入型', value: 'NON'},
                            {key: '单选型', value: 'SINGLE'},
                            {key: '多选型', value: 'MULTI'}
                        ]
                    },
                    displayField: 'key',
                    valueField: 'value',
                    allowBlank: true,
                    allowReset: true,
                },
                {
                    name: 'valueType',
                    xtype: 'combo',
                    fieldLabel: i18n.getKey('valueType'),
                    itemId: 'valueType',
                    editable: false,
                    allowReset: true,
                    valueField: 'value',
                    displayField: 'name',
                    store: Ext.create('Ext.data.Store', {
                        fields: ['name', 'value'],
                        data: [
                            {name: 'String', value: 'String'},
                            {name: 'Number', value: 'Number'},
                            {name: 'Boolean', value: 'Boolean'},
                        ]
                    })
                },
            ]
        };
        me.callParent();
    },
})
