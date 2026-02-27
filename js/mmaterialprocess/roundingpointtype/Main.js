/**
 * Created by nan on 2020/3/10.
 */
Ext.onReady(function () {

    var store = Ext.create('CGP.mmaterialprocess.roundingpointtype.store.RoundingPointTypeStore', {});
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('roundingPointType'),
        block: 'mmaterialprocess/roundingpointtype',
        editPage: 'edit.html',
        //权限控制
        gridCfg: {
            store: store,
            frame: false,
            columnDefaults: {
                autoSizeColumn: true
            },
            columns: [{
                text: i18n.getKey('id'),
                dataIndex: '_id',
                itemId: 'id',
                sortable: true
            }, {
                text: i18n.getKey('name'),
                dataIndex: 'name',
                itemId: 'name',
                width: 200,
                sortable: true
            }, {
                text: i18n.getKey('description'),
                dataIndex: 'description',
                itemId: 'description',
                width: 300,
                sortable: true
            }, {
                text: i18n.getKey('type'),
                dataIndex: 'clazz',
                itemId: 'clazz',
                flex: 1,
                sortable: true,
                renderer: function (value, mateData, record) {
                    return value.split('.').pop();
                }
            }]
        },
        // 搜索框
        filterCfg: {
            items: [{
                id: 'idSearchField',
                name: '_id',
                xtype: 'textfield',
                isLike: false,
                fieldLabel: i18n.getKey('id'),
                itemId: 'id'
            }, {
                name: 'name',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('name'),
                itemId: 'name'
            }, {
                name: 'description',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('description'),
                itemId: 'description'
            }]
        }
    });
})
