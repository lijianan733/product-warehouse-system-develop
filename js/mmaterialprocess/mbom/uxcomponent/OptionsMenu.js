/**
 * Created by nan on 2020/2/10.
 * 物料上的选项菜单
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.mbom.view.mrpmaterialrelation.view.ManageMrpMaterialRelationWin'
])
Ext.define('CGP.mmaterialprocess.mbom.uxcomponent.OptionsMenu', {
    extend: 'Ext.button.Button',
    MMId: null,//物料的id,
    name: null,//物料的名称
    isLeaf: null,//是否为叶子节点
    clazz: null,//类型
    state: null,//物料的状态，是否已用
    materialGrid: null,//物料的管理页
    text: i18n.getKey('options'),
    iconCls: 'icon_tool',
    infoTab: null,//详细选项卡
    initComponent: function () {
        var me = this;
        var id = me.MMId;
        var name = me.name;
        var isLeaf = me.isLeaf;
        var clazz = me.clazz;
        var state = me.state;
        var isReadOnly = me.isReadOnly;
        var materialGrid = me.materialGrid;
        var controller = Ext.create('CGP.mmaterialprocess.mbom.controller.Controller');
        me.menu = {
            xtype: 'menu',
            items: [
                {
                    text: i18n.getKey('check') + i18n.getKey('produce') + i18n.getKey('materialTree'),
                    disabledCls: 'menu-item-display-none',
                    hidden: clazz == 'com.qpp.qris.eds.domain.material.MMU',
                    handler: function () {
                        JSOpen({
                            id: 'mbom_materialstree',
                            url: path + "partials/mmaterialprocess/mbom/materialtree.html" +
                                "?materialId=" + id + '&materialName=' + name + '&isLeaf=' + isLeaf + '&state=' + state,
                            title: i18n.getKey('produce') + i18n.getKey('materialTree'),
                            refresh: true
                        });
                    }
                },
                {
                    text: i18n.getKey('check') + i18n.getKey('produce') + i18n.getKey('bomStructure'),
                    disabledCls: 'menu-item-display-none',
                    handler: function () {
                        JSOpen({
                            id: 'mbom_bomtree',
                            url: path + "partials/mmaterialprocess/mbom/bomtree.html?materialId=" + id + '&materialName=' + name + '&type=' + clazz + '&state=' + state,
                            title: i18n.getKey('produce') + i18n.getKey('bomTree') + '(' + id + ')',
                            refresh: true
                        });
                    }
                },
                {
                    text: i18n.getKey('manager') + i18n.getKey('bomRelationShip'),
                    disabledCls: 'menu-item-display-none',
                    hidden: clazz == 'com.qpp.qris.eds.domain.material.MMU',
                    handler: function () {
                        JSOpen({
                            id: 'managerRelationShip',
                            url: path + "partials/mmaterialprocess/mbom/view/mbomsbomrelationship/main.html?mmtId=" + id + '&isReadOnly=' + isReadOnly,
                            title: i18n.getKey('manager') + i18n.getKey('bomRelationShip'),
                            refresh: true
                        });
                    }
                },
                {
                    text: i18n.getKey('generate') + i18n.getKey('process') + i18n.getKey('config'),
                    disabledCls: 'menu-item-display-none',
                    hidden: clazz == 'com.qpp.qris.eds.domain.material.MMU',
                    handler: function () {
                        JSOpen({
                            id: 'generateProcess',
                            url: path + "partials/mmaterialprocess/mbom/view/generateprocess/main.html?mmtId=" + id + '&isReadOnly=' + isReadOnly,
                            title: i18n.getKey('manager') + i18n.getKey('generate') + i18n.getKey('process') + i18n.getKey('config'),
                            refresh: true
                        });
                    }
                },
                {
                    text: i18n.getKey('generate') + i18n.getKey('MMU和工序'),
                    disabledCls: 'menu-item-display-none',
                    hidden: clazz == 'com.qpp.qris.eds.domain.material.MMU',
                    handler: function () {
                        controller.selectConfigurableProduct(id)
                    }
                },
                {
                    text: i18n.getKey('复制mmt结点'),
                    /*
                                            disabledCls: 'menu-item-display-none',
                    */
                    /*
                                        disabled: true,//房芳要求
                    */
                    hidden: true,
                    handler: function () {
                        controller.copyMMT(id, name, materialGrid);
                    }
                },
                {
                    text: i18n.getKey('Mrp') + i18n.getKey('param') + i18n.getKey('config'),
                    disabledCls: 'menu-item-display-none',
                    handler: function () {
                        controller.editMrpParamConfig(id);
                    }
                },
                {
                    text: i18n.getKey('物料生产信息配置'),
                    disabledCls: 'menu-item-display-none',
                    hidden: clazz != 'com.qpp.qris.eds.domain.material.MMU',
                    handler: function () {
                        controller.editMrpMaterialRelationship(id, clazz);
                    }
                },
                {
                    text: i18n.getKey('复制mmt(包含配置)'),
                    disabledCls: 'menu-item-display-none',
                    hidden: clazz == 'com.qpp.qris.eds.domain.material.MMU',
                    handler: function () {
                        controller.copyMMTWithConfig(id);
                    }
                },
                {
                    text: i18n.getKey('查看复制mmt(包含配置)历史'),
                    disabledCls: 'menu-item-display-none',
                    hidden: clazz == 'com.qpp.qris.eds.domain.material.MMU',
                    handler: function () {
                        controller.checkCopyMMTWithConfigHistory(id);
                    }
                },
                {
                    text: i18n.getKey('monitor') + i18n.getKey('point') + i18n.getKey('config'),
                    disabledCls: 'menu-item-display-none',
                    hidden: clazz == 'com.qpp.qris.eds.domain.material.MMU',
                    handler: function () {
                        controller.monitorPointConfig(id);
                    }
                },
                {
                    text: i18n.getKey('preprocess'),
                    disabledCls: 'menu-item-display-none',
                    menu: [
                        {
                            text: i18n.getKey('barCode') + i18n.getKey('config'),
                            handler: function () {
                                JSOpen({
                                    id: 'barCodeConfig',
                                    url: path + "partials/mmaterialprocess/mbom/view/preprocess/barcodeconfig/main.html?mmId=" + id + '&clazz=' + clazz + '&isReadOnly=' + isReadOnly,
                                    title: i18n.getKey('barCode') + i18n.getKey('config'),
                                    refresh: true
                                });
                            }
                        },
                        {
                            text: i18n.getKey('thumbnail') + i18n.getKey('config'),
                            handler: function () {
                                JSOpen({
                                    id: 'thumbnailConfig',
                                    url: path + "partials/mmaterialprocess/mbom/view/preprocess/thumbnailconfig/main.html?mmId=" + id + '&clazz=' + clazz + '&isReadOnly=' + isReadOnly,
                                    title: i18n.getKey('thumbnail') + i18n.getKey('config'),
                                    refresh: true
                                });
                            }
                        },
                        {
                            text: i18n.getKey('mapping') + i18n.getKey('context'),
                            hidden: clazz == 'com.qpp.qris.eds.domain.material.MMU',
                            handler: function () {
                                JSOpen({
                                    id: 'mappingContext',
                                    url: path + "partials/mmaterialprocess/mbom/view/preprocess/mappingcontext/main.html?mmtId=" + id + '&isReadOnly=' + isReadOnly,
                                    title: i18n.getKey('mapping') + i18n.getKey('context'),
                                    refresh: true
                                });
                            }
                        },
                        {
                            text: i18n.getKey('optionalUOperation'),
                            hidden: clazz == 'com.qpp.qris.eds.domain.material.MMU',
                            handler: function () {
                                JSOpen({
                                    id: 'optionalUOperation',
                                    url: path + "partials/mmaterialprocess/mbom/view/preprocess/optionaluoperation/main.html?mmtId=" + id + '&isReadOnly=' + isReadOnly,
                                    title: i18n.getKey('optionalUOperation'),
                                    refresh: true
                                });
                            }
                        },
                        {
                            text: i18n.getKey('UProcessInstanceArgsConfig'),
                            hidden: clazz == 'com.qpp.qris.eds.domain.material.MMU',
                            handler: function () {
                                JSOpen({
                                    id: 'UProcessInstanceArgsConfig',
                                    url: path + "partials/mmaterialprocess/mbom/view/preprocess/uprocessinstanceargsconfig/main.html?mmtId=" + id + '&isReadOnly=' + isReadOnly,
                                    title: i18n.getKey('UProcessInstanceArgsConfig'),
                                    refresh: true
                                });
                            }
                        },
                        {
                            text: i18n.getKey('MMUToUMUConfig'),
                            hidden: clazz == 'com.qpp.qris.eds.domain.material.MMU',
                            handler: function () {
                                JSOpen({
                                    id: 'MMTToUMUConfig',
                                    url: path + "partials/mmaterialprocess/mbom/view/preprocess/mmttoumuconfig/main.html?mmtId=" + id + '&isReadOnly=' + isReadOnly,
                                    title: i18n.getKey('MMUToUMUConfig'),
                                    refresh: true
                                });
                            }
                        },
                        {
                            text: i18n.getKey('roundingPoint'),
                            handler: function () {
                                JSOpen({
                                    id: 'roundingPoint',
                                    url: path + "partials/mmaterialprocess/mbom/view/preprocess/roundingpoint/main.html?mmId=" + id + '&clazz=' + clazz + '&isReadOnly=' + isReadOnly,
                                    title: i18n.getKey('roundingPoint'),
                                    refresh: true
                                });
                            }
                        }
                    ]
                },
                {
                    text: isReadOnly ? i18n.getKey('切换为非只读状态') : i18n.getKey('切换为只读状态'),
                    disabledCls: 'menu-item-display-none',
                    hidden: clazz == 'com.qpp.qris.eds.domain.material.MMU',
                    handler: function (menu) {
                        var optionsMenuBtn = menu.ownerCt.ownerButton;
                        if (optionsMenuBtn.infoTab) {
                            optionsMenuBtn.infoTab.el.mask();
                        }
                        setTimeout(function () {
                            var materialBomTree = Ext.getCmp('materialBomTree');
                            var result = controller.switchReadOnlyState(id, isReadOnly ? false : true);
                            if (result == true) {
                                var responseMsg = '成功切换为：非只读状态';
                                if (isReadOnly == false) {
                                    responseMsg = '成功切换为：只读状态';
                                }
                                Ext.Msg.alert(i18n.getKey('prompt'), responseMsg, function () {
                                    if (optionsMenuBtn.materialGrid) {
                                        optionsMenuBtn.materialGrid.store.load();
                                    } else if (materialBomTree) {
                                        var currentNode = materialBomTree.getStore().getNodeById(id);
                                        if (currentNode.isRoot()) {
                                            materialBomTree.getSelectionModel().clearSelections();
                                            materialBomTree.getStore.load({
                                                node: currentNode,
                                                callback: function (records) {
                                                    materialBomTree.getSelectionModel().select(currentNode);

                                                }
                                            })
                                        } else {
                                            var parentNode = currentNode.parentNode;
                                            materialBomTree.store.load({
                                                node: parentNode,
                                                callback: function (records) {
                                                    records.forEach(function (item) {
                                                        if (item.get('id') == id) {
                                                            materialBomTree.getSelectionModel().select(item);
                                                            return false;
                                                        }
                                                    })
                                                }
                                            })
                                        }
                                    }
                                    if (optionsMenuBtn.infoTab) {
                                        optionsMenuBtn.infoTab.el.unmask();
                                    }
                                    var configTabs = [
                                        "managerRelationShip", "edit_mbomsbomrelationship", "generateProcess", "edit_generateProcess", "barCodeConfig",
                                        "barCodeConfig_edit", "thumbnailConfig", "thumbnailConfig_edit", "mappingContext", "mappingcontext_edit",
                                        "optionalUOperation", "optionalUOperation_edit", "UProcessInstanceArgsConfig", "UProcessInstanceArgsConfig_edit",
                                        "MMTToUMUConfig", "roundingPoint", "roundingPoint_edit"];
                                    var currentTabs = top.Ext.getCmp('tabs').items.items;
                                    for (var i = 0; i < currentTabs.length; i++) {
                                        if (Ext.Array.contains(configTabs, currentTabs[i].id)) {
                                            if (currentTabs[i].title.indexOf('新建') != -1) {//新建的界面关闭
                                                currentTabs[i].close();
                                                i--;
                                            } else {//管理界面，编辑界面切换状态
                                                var tabLocation = top.document.getElementById('tabs_iframe_' + currentTabs[i].id).contentWindow.location;
                                                if (isReadOnly) {
                                                    tabLocation.search = tabLocation.search.replace('isReadOnly=true', 'isReadOnly=false');
                                                } else {
                                                    tabLocation.search = tabLocation.search.replace('isReadOnly=false', 'isReadOnly=true');
                                                }
                                            }
                                        }
                                    }
                                });
                            }
                        }, 100)

                    }
                },
                {
                    text: i18n.getKey('查看生产结构映射'),
                    handler: function () {
                        JSOpen({
                            id: 'mbommappingpage',
                            url: path + "partials/mmaterialprocess/mbommapping/main.html?mmtId=" + id,
                            title: i18n.getKey('生产结构映射'),
                            refresh: true
                        });
                    }
                }
            ]
        }
        me.callParent();
    }
})
