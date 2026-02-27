/**
 * Created by nan on 2019/4/23.
 */
Ext.onReady(function () {

    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('mbomMapping'),
        block: 'mmaterialprocess/mbomMapping',
        editPage: 'edit.html',
        //权限控制
        /*   accessControl: true,
           tbarCfg: {
               hiddenButtons: ['create', 'delete']
           },*/
        tbarCfg: {
            btnCreate: {
                text: i18n.getKey('add'),
                handler: function (view) {
                    JSOpen({
                        id: "mbomMapping_edit",
                        url: path + 'partials/mmaterialprocess/mbommapping/edit.html',
                        title: i18n.getKey('create') + i18n.getKey('MBOMMapping'),
                        refresh: true
                    });
                }
            }
        },
        gridCfg: {
            store: Ext.create('CGP.mmaterialprocess.mbommapping.store.MaterialMappingStore', {}),
            frame: false,
            columnDefaults: {
                autoSizeColumn: true
            },
            editAction: true,//是否启用edit的按钮
            deleteAction: true,//是否启用delete的按钮
            editActionHandler: function (grid, rowIndex, colIndex, a, b, record) {//编辑按钮的映射
                JSOpen({
                    id: "mbomMapping_edit",
                    url: path + 'partials/mmaterialprocess/mbommapping/edit.html?id=' + record.get('_id'),
                    title: i18n.getKey('edit') + i18n.getKey('MBOMMapping'),
                    refresh: true
                });
            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    itemId: 'id',
                    sortable: true
                },
                {
                    text: i18n.getKey('smtId'),
                    dataIndex: 'smtId',
                    itemId: 'smtId',
                    sortable: true
                },
                {
                    text: i18n.getKey('mmtId'),
                    dataIndex: 'mmtId',
                    itemId: 'mmtId',
                    sortable: true
                },
                {
                    text: i18n.getKey('description'),
                    dataIndex: 'description',
                    flex: 1,
                    itemId: 'description'
                },
            ]
        },
        // 搜索框
        filterCfg: {
            items: [
                {
                    name: '_id',
                    xtype: 'textfield',
                    isLike: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                }, {
                    name: 'smtId',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('smtId'),
                    itemId: 'smtId'
                },
                {
                    name: 'mmtId',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('mmtId'),
                    itemId: 'mmtId'
                },
                {
                    name: 'description',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('description'),
                    itemId: 'description'
                }
            ]
        }

    });
})

