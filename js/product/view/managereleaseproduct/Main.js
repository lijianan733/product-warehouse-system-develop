/**
 * @Description:
 * @author nan
 * @date 2025/1/14
 */
Ext.Loader.syncRequire([
    'CGP.product.view.managereleaseproduct.store.ReleaseHistoryStore'
])
Ext.onReady(function () {
    var productId = JSGetQueryString('productId');
    var productClazz = JSGetQueryString('clazz');
    var page = Ext.create('Ext.ux.ui.GridPage', {
        tbarCfg: {
            btnCreate: {
                text: i18n.getKey('Release产品'),
                width: 120,
                handler: function (btn) {
                    Ext.create('CGP.product.view.managereleaseproduct.view.ManageReleaseProductWin', {
                        productId: productId,
                        productClazz: productClazz,
                        outGrid: btn.ownerCt.ownerCt
                    }).show();
                }
            },
            btnDelete: {
                disabled: true,
            }
        },
        gridCfg: {
            store: Ext.create('CGP.product.view.managereleaseproduct.store.ReleaseHistoryStore'),
            frame: false,
            editAction: false,
            deleteAction: false,
            columns: [
                {
                    text: i18n.getKey('description'),
                    dataIndex: 'comment',
                    width: 200,
                    itemId: 'comment'
                },
                {
                    text: i18n.getKey('version'),
                    dataIndex: 'version',
                    width: 100,
                    itemId: 'version'
                },
                {
                    text: i18n.getKey('操作人'),
                    dataIndex: 'operatorEmail',
                    width: 165,
                },
                {
                    text: i18n.getKey('操作时间'),
                    dataIndex: 'operatorDate',
                    width: 120,
                    renderer: function (value, metadata, record) {
                        metadata.style = "color: gray";
                        var date = new Date(value);
                        value = Ext.Date.format(date, 'Y/m/d H:i');
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return '<div style="white-space:normal;">' + value + '</div>';
                    }
                },
                {
                    text: '兼容版本',
                    dataIndex: 'compatibleVersions'
                },
                {
                    xtype: 'atagcolumn',
                    dataIndex: 'operatorEmail',
                    text: i18n.getKey('Release信息'),
                    flex: 1,
                    getDisplayName: function () {
                        return `<a class="atag_display">查看</a>`;
                    },
                    clickHandler: function (value, metaData, record) {
                        var controller = Ext.create('CGP.product.view.managereleaseproduct.controller.Controller');
                        var items = controller.builderFieldsetItems({
                            productConfigBom: record.get('bom'),
                            productConfigImposition: record.get('imposition'),
                            productConfigView: record.get('view'),
                            productConfigDesign: record.get('design'),
                            productConfigMapping: record.get('mapping'),
                            productConfigMockup: record.get('mockup')
                        });
                        var win = Ext.create('Ext.window.Window', {
                            modal: true,
                            constraint: true,
                            title: '该次Release产品内容',
                            layout: 'fit',
                            items: [{
                                xtype: 'errorstrickform',
                                layout: 'vbox',
                                defaults: {
                                    width: 450,
                                    margin: '5 25'
                                },
                                items: items
                            }]
                        });
                        win.show();
                    }
                },
            ]
        },
        filterCfg: {
            items: [
                {
                    name: 'relationProduct._id',
                    xtype: 'numberfield',
                    fieldLabel: i18n.getKey('产品'),
                    itemId: 'id',
                    hidden: true,
                    value: productId,
                },
                {
                    name: 'operatorEmail',
                    xtype: 'textfield',
                    isLike: true,
                    fieldLabel: i18n.getKey('操作人'),
                    itemId: 'operatorEmail'
                },
                {
                    name: 'comment',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('描述'),
                    itemId: 'comment'
                },
                {
                    xtype: 'daterange',
                    name: 'createdDate',
                    width: 350,
                    fieldLabel: i18n.getKey('操作日期'),
                    itemId: 'createdDate'
                },
            ]
        }
    });
});