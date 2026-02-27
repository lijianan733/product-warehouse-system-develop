/**
 * Created by nan on 2020/2/27.
 */
Ext.onReady(function () {
    var mmtId = JSGetQueryString('mmtId');
    var store = Ext.create('CGP.mmaterialprocess.mbom.view.preprocess.mmttoumuconfig.store.MMTToUMUConfigStore', {
        autoLoad: true,
        params: {
            filter: Ext.JSON.encode([{
                name: 'mmt',
                type: 'string',
                value: mmtId
            }])
        }
    });
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('MMTToUMUConfig'),
        block: 'mbom/view/preprocess/mmttoumuconfig',
        editPage: 'edit.html',
        tbarCfg: {
            btnCreate: {
                handler: function (view) {
                    JSOpen({
                        id: 'mmttoumuconfig_edit',
                        url: path + 'partials/mmaterialprocess/mbom/view/preprocess/mmttoumuconfig/edit.html?MMTId=' + mmtId,
                        title: i18n.getKey('create') + '_' + i18n.getKey('MMTToUMUConfig'),
                        refresh: true
                    });
                }
            }
        },
        gridCfg: {
            store: store,
            frame: false,
            columnDefaults: {
                autoSizeColumn: true
            },
            editActionHandler: function (grid, rowIndex, colIndex, view, event, record, dom) {//编辑按钮的操作
                JSOpen({
                    id: 'mmttoumuconfig_edit',
                    url: path + 'partials/mmaterialprocess/mbom/view/preprocess/mmttoumuconfig/edit.html?id=' + record.getId() + '&MMTId=' + mmtId,
                    title: i18n.getKey('edit') + '_' + i18n.getKey('MMTToUMUConfig'),
                    refresh: true
                });
            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    itemId: '_id',
                },
                {
                    text: i18n.getKey('name'),
                    dataIndex: 'name',
                    itemId: 'name',
                }, {
                    text: i18n.getKey('mmt'),
                    dataIndex: 'mmt',
                    itemId: 'mmt',
                    width: 200,
                    renderer: function (value, mateData, record) {
                        return value.name + '(' + value._id + ')';
                    }
                }, {
                    text: i18n.getKey('isMatched'),
                    dataIndex: 'isMatched',
                    itemId: 'isMatched',
                    flex: 1,
                    canChangeValue: false,//是否可以通过编辑改变record的值
                    xtype: 'valueexcomponentcolumn'
                }
            ]
        },
        // 搜索框
        filterCfg: {
            items: [{
                name: 'id',
                xtype: 'numberfield',
                allowDecimals: false,
                hideTrigger: true,
                fieldLabel: i18n.getKey('id'),
                itemId: 'id'
            }, {
                name: 'name',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('name'),
                itemId: 'name'
            }]
        }

    });
});
