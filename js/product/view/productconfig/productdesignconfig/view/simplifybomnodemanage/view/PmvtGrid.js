/**
 * Created by nan on 2021/4/15
 * 这里管理的PMVT,是sbom节点中使用的
 *
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productdesignconfig.view.salematerialbommvtmanage.view.PmvtGrid'
])
Ext.define('CGP.product.view.productconfig.productdesignconfig.view.simplifybomnodemanage.view.PmvtGrid', {
    extend: 'CGP.common.commoncomp.QueryGrid',
    itemId: 'pmvtGrid',
    data: null,
    topTab: null,
    productConfigDesignId: null,
    productBomConfigId: null,
    simplifyBomConfigId: null,
    materialId: null,
    builderConfigTab: null,
    materialPath: null,
    addPMVTOrMMVT: function (columns) {
        var pmvtGrid = this;
        var outGrid = this.grid;
        var mvtData = [];//pmvt+mmvt,不包含已经添加了的,如果已经配置了PMVT了，查询出来的就不会有MMVT
        var isHadPMVT = false;//是否已经配置了PMVT
        outGrid.store.data.each(function (item) {
            if (item.get('clazz') == 'com.qpp.cgp.domain.bom.ProductMaterialViewType') {
                isHadPMVT = true;
            }
        });
        var outGridIds = outGrid.store.data.keys;
        var getMVtData = function (designId, materialPath, isHadPMVT) {
            //获取到指定路径下所有数据
            var allMVTData = [];
            var url = adminPath + `api/materialMvts/productConfigDesign/${designId}/getAllMvt`;
            JSAjaxRequest(url, 'GET', false, false, false, function (require, success, response) {
                if (success) {
                    var responseText = Ext.JSON.decode(response.responseText);
                    if (responseText.success) {
                        allMVTData = responseText.data;
                    }
                }
            });
            allMVTData = allMVTData.filter(function (item) {
                var isValid = 0;
                //同物料路径
                if (item.materialPath == materialPath) {
                    isValid++;
                }
                //还没添加过
                if (Ext.Array.contains(outGridIds, item._id) == false) {
                    isValid++;
                }
                //已经添加过PMVT后，不能添加MMVT
                if (isHadPMVT == true && item.clazz == 'com.qpp.cgp.domain.bom.MaterialMvt') {

                } else {
                    isValid++;
                }
                return isValid == 3;
            });
            return allMVTData;
        };
        mvtData = getMVtData(pmvtGrid.productConfigDesignId, pmvtGrid.materialPath, isHadPMVT);
        var win = Ext.create('Ext.window.Window', {
            title: i18n.getKey('PMVT/MMVT'),
            width: 1000,
            minHeight: 350,
            modal: true,
            constrain: true,
            layout: {
                type: 'fit'
            },
            items: [{
                xtype: 'grid',
                selType: 'checkboxmodel',
                isHadPMVT: isHadPMVT,
                columns: columns,
                features: [{
                    ftype: 'grouping',
                    groupHeaderTpl: [
                        '{name:this.getDisplayName}',
                        {
                            getDisplayName: function (name) {
                                console.log(this)
                                var isHadPMVT = this.owner.grid.isHadPMVT;
                                if (name === 'com.qpp.cgp.domain.bom.ProductMaterialViewType') {
                                    return '<span style="color:green;">PMVT</span>';
                                } else if (name === 'com.qpp.cgp.domain.bom.MaterialMvt') {
                                    return '<span style="color:green;">MMVT</span>' + (isHadPMVT ? '<font color="red">已配置PMVT,不可添加MMVT</font>' : '');
                                }
                            }
                        }
                    ]
                }],
                store: {
                    xtype: 'store',
                    groupField: 'clazz',
                    model: 'CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.model.ProductMaterialViewTypeVersionFiveModel',
                    proxy: {
                        type: 'memory'
                    },
                    data: mvtData,
                }
            }],
            bbar: [
                '->',
                {
                    xtype: 'button',
                    iconCls: 'icon_save',
                    text: i18n.getKey('confirm'),
                    handler: function (btn) {
                        //把outGrid的数据和当前的数据合并
                        var win = btn.ownerCt.ownerCt;
                        var grid = win.items.items[0];
                        var selections = grid.getSelectionModel().getSelection();
                        var pmvtIds = [];
                        var pmvtCodes = [];
                        //MMVT信息
                        var mmvtIds = [];
                        var mmvtCodes = [];
                        //统计外围grid
                        outGrid.store.each(function (item) {
                            var id = item.getId();
                            var code = item.get('code');
                            var clazz = item.get('clazz');
                            if (clazz == 'com.qpp.cgp.domain.bom.ProductMaterialViewType' && pmvtIds.indexOf(id) == -1) {
                                //不存在该记录
                                pmvtIds.push(id);
                                pmvtCodes.push(code);
                            } else if (clazz == 'com.qpp.cgp.domain.bom.MaterialMvt' && pmvtIds.indexOf(id) == -1) {
                                //不存在该记录
                                mmvtIds.push(id);
                                mmvtCodes.push(code);
                            }
                        });
                        selections.map(function (item) {
                            var id = item.get('_id');
                            var code = item.get('code');
                            var clazz = item.get('clazz');
                            if (clazz == 'com.qpp.cgp.domain.bom.ProductMaterialViewType' && pmvtIds.indexOf(id) == -1) {
                                //不存在该记录
                                pmvtIds.push(id);
                                pmvtCodes.push(code);
                            } else if (clazz == 'com.qpp.cgp.domain.bom.MaterialMvt' && pmvtIds.indexOf(id) == -1) {
                                //不存在该记录
                                mmvtIds.push(id);
                                mmvtCodes.push(code);
                            }
                        })
                        if (selections.length > 0) {
                            if (pmvtIds && pmvtIds.length > 0) {
                                pmvtGrid.controller.savePMVT(pmvtGrid.simplifyBomConfigId, pmvtGrid.sbomNode.getId(), pmvtIds, outGrid, '添加成功', pmvtCodes);
                            }
                            if (mmvtIds && mmvtIds.length > 0) {
                                pmvtGrid.controller.saveMMVT(pmvtGrid.simplifyBomConfigId, pmvtGrid.sbomNode.getId(), mmvtIds, outGrid, '添加成功', mmvtCodes);
                            }
                            win.close();
                        }
                    }
                },
                {
                    xtype: 'button',
                    iconCls: 'icon_cancel',
                    text: i18n.getKey('cancel'),
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt;
                        win.close();
                    }
                }
            ]
        });
        win.show();
    },
    initComponent: function () {
        var me = this;
        var store = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.simplifybomnodemanage.store.SimplifyPMVTStore', {
            groupField: 'clazz',
            pageSize: 1000,
            autoLoad: false,
            bomConfigId: me.simplifyBomConfigId,
        });
        me.controller = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.simplifybomnodemanage.controller.Controller');
        var columns = [
            {
                xtype: 'atagcolumn',
                dataIndex: '_id',
                text: i18n.getKey('id'),
                clickHandler: function (value, metadata, record) {
                    var clazz = record.get('clazz');
                    var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');
                    var productId = builderConfigTab.productId;
                    if (clazz === 'com.qpp.cgp.domain.bom.ProductMaterialViewType') {
                        var controller = Ext.create('CGP.product.view.productconfig.productimpositionconfig.view.compositionconfig.view.GenerateJobConfig.controller.Controller');
                        controller.checkProductMaterialViewType('', productId, me.productBomConfigId, me.productConfigDesignId, record.getId());
                    } else if (clazz === 'com.qpp.cgp.domain.bom.MaterialMvt') {
                        builderConfigTab.managerMMVT(me.productConfigDesignId, '', record.get('_id'), me.productBomConfigId);
                    }
                },
            },
            {
                dataIndex: 'name',
                text: i18n.getKey('name'),
                renderer: function (value, metadata) {
                    metadata.tdAttr = 'data-qtip="' + value + '"';
                    return value;
                }
            },
            {
                dataIndex: 'code',
                text: i18n.getKey('code'),
                renderer: function (value, metadata) {
                    metadata.tdAttr = 'data-qtip="' + value + '"';
                    return value;
                }
            },
            {
                xtype: "auto_bread_word_column",
                dataIndex: 'materialPath',
                text: i18n.getKey('materialPath'),
                width: 200,
                renderer: function (value, metadata) {
                    metadata.tdAttr = 'data-qtip="' + value + '"';
                    return value;
                }
            },
            {
                dataIndex: 'materialViewType',
                text: i18n.getKey('materialViewType'),
                flex: 1,
                minWidth: 200,
                xtype: 'atagcolumn',
                getDisplayName: function (value, metadata, record) {
                    var name = '';
                    if (!Ext.isEmpty(value['name'])) {
                        name = value['name'];
                    }
                    var description = '';
                    if (!Ext.isEmpty(value['description'])) {
                        description = value['description'];
                    }
                    var resultString = i18n.getKey('id') + '：' + '<a href="#" style="color: blue">'
                        + '(' + value['_id'] + ')' + '</a>' + '<br>' + i18n.getKey('name') + '：' + name + '<br>'
                        + i18n.getKey('description') + '：' + description;
                    return resultString;
                },
                clickHandler: function (value, metadata, record) {
                    var clazz = record.get('clazz');
                    if (clazz === 'com.qpp.cgp.domain.bom.ProductMaterialViewType') {
                        var id = value['_id'];
                        var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');
                        var productId = builderConfigTab.productId;
                        builderConfigTab.managerProductMaterialViewType(me.productConfigDesignId, me.productBomConfigId, productId,
                            null, i18n.getKey('productMaterialViewType'), id);

                    } else if (clazz === 'com.qpp.cgp.domain.bom.MaterialMvt') {
                        var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');
                        var _id = value['_id'];
                        builderConfigTab.managerMMVT(me.productConfigDesignId, '', _id, me.productBomConfigId);
                    }
                }
            }
        ];
        var filterfig = {
            hidden: true,
            items: [
                {
                    name: 'materialPath',
                    xtype: 'textfield',
                    hidden: true,
                    isLike: false,
                    itemId: 'materialPath'
                },
                {
                    name: 'productConfigDesignId',
                    xtype: 'numberfield',
                    hidden: true,
                    fieldLabel: i18n.getKey('productConfigDesignId'),
                    itemId: 'productConfigDesignId'
                },
            ]
        };
        var controller = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.simplifybomnodemanage.controller.Controller');
        me.title = 'pmvt/mmvt';
        me.gridCfg = {
            selType: 'checkboxmodel',
            store: store,
            editAction: false,
            deleteAction: true,
            features: [{
                ftype: 'grouping',
                groupHeaderTpl: [
                    '{name:this.getDisplayName}',
                    {
                        getDisplayName: function (name) {
                            if (name === 'com.qpp.cgp.domain.bom.ProductMaterialViewType') {
                                return '<span style="color:green;">PMVT</span>';
                            } else if (name === 'com.qpp.cgp.domain.bom.MaterialMvt') {
                                return '<span style="color:green;">MMVT</span>';
                            }
                        }
                    }
                ]
            }],
            deleteActionHandler: function (view, rowIndex, colIndex, action, event, record) {
                Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('deleteConfirm'), function (selector) {
                    if (selector == 'yes') {
                        var grid = view.ownerCt;
                        grid.store.remove(record);
                        var pmvtGrid = grid.ownerCt;
                        var pmvtIds = [];
                        var pmvtCodes = [];
                        var mmvtIds = [];
                        var mmvtCodes = [];
                        grid.store.each(function (item) {
                            var id = item.get('_id');
                            var code = item.get('code');
                            var clazz = item.get('clazz');
                            if (clazz == 'com.qpp.cgp.domain.bom.ProductMaterialViewType') {
                                //不存在该记录
                                pmvtIds.push(id);
                                pmvtCodes.push(code);
                            } else if (clazz == 'com.qpp.cgp.domain.bom.MaterialMvt') {
                                //不存在该记录
                                mmvtIds.push(id);
                                mmvtCodes.push(code);
                            }
                        });
                        if (pmvtIds) {
                            pmvtGrid.controller.savePMVT(pmvtGrid.simplifyBomConfigId, pmvtGrid.sbomNode.getId(), pmvtIds, grid, i18n.getKey('deleteSuccess'), pmvtCodes);
                        }
                        if (mmvtIds) {
                            pmvtGrid.controller.saveMMVT(pmvtGrid.simplifyBomConfigId, pmvtGrid.sbomNode.getId(), mmvtIds, grid, i18n.getKey('deleteSuccess'), mmvtCodes);
                        }
                    }
                })
            },
            tbar: [
                {
                    xtype: 'button',
                    iconCls: 'icon_create',
                    text: i18n.getKey('add'),
                    handler: function (btn) {
                        var outGrid = btn.ownerCt.ownerCt;
                        var pmvtGrid = outGrid.ownerCt;
                        pmvtGrid.addPMVTOrMMVT(columns);
                    }
                },
                {
                    xtype: 'button',
                    iconCls: 'icon_delete',
                    text: i18n.getKey('delete'),
                    handler: function (btn) {
                        Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('deleteConfirm'), function (selector) {
                            if (selector == 'yes') {
                                var outGrid = btn.ownerCt.ownerCt;
                                var pmvtGrid = outGrid.ownerCt;
                                var selections = outGrid.getSelectionModel().getSelection();
                                outGrid.store.remove(selections);
                                var pmvtIds = outGrid.store.data.keys;
                                var pmvtCodes = [];
                                outGrid.store.each(function (item) {
                                    pmvtCodes.push(item.get('code'));
                                });
                                pmvtGrid.controller.savePMVT(pmvtGrid.simplifyBomConfigId, pmvtGrid.sbomNode.getId(), pmvtIds, outGrid, i18n.getKey('deleteSuccess'), pmvtCodes);
                            }
                        })
                    }
                },
                {
                    xtype: 'displayfield',
                    fieldStyle: {
                        color: 'red'
                    },
                    iconCls: 'icon_delete',
                    value: '同一物料路径下的PMVT和MMVT只能存在一种'
                }

            ],
            multiSelect: true,
            defaults: {
                width: 200
            },
            columns: columns
        };
        me.filterCfg = filterfig;
        me.callParent();
        me.on('afterrender', function () {
            var page = this;
            var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');
            var productId = builderConfigTab.productId;
            var isLock = JSCheckProductIsLock(productId);
            if (isLock) {
                JSLockConfig(page);
            }
        });
    },
    refreshData: function (data) {
        var me = this;
        var store = me.down('grid').getStore();
        me.sbomNode = data;
        me.data = data;
        me.sbomNodeId = data.getId();
        me.materialPath = data.get('materialPath');
        me.productConfigDesignId = me.productConfigDesignId;
        me.filter.getComponent('materialPath').setValue(data.get('materialPath'));
        store.proxy.extraParams = {
            nodeId: data.getId(),
            materialPath: data.get('materialPath')
        };
        store.loadPage(1);

    }
});

