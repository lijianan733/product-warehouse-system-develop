Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productviewconfig.view.navigationV3.store.NavigationStore',
    'CGP.product.view.productconfig.productviewconfig.view.navigationV4.store.NavigationStore'
]);
Ext.define("CGP.product.view.productconfig.productviewconfig.view.viewconfigv3.view.NavigationTree", {
    extend: "Ext.tree.Panel",
    alias: 'widget.navigationtree',
    itemId: 'navigationTree',
    id: 'navigationTree',
    region: 'west',
    width: 350,
    config: {
        rootVisible: false,
        useArrows: true,
        viewConfig: {
            markDirty: false,
            stripeRows: true,
            loadMask: true,
            enableTextSelection: true
        }
    },
    split: true,
    autoScroll: true,
    children: null,
    rootVisible: false,
    header: false,
    deselectRecord: null,//记录将被取消选择的记录
    recordData: null,//builderViewDto的数据
    productViewConfigId: null,
    getValue: function () {
        var me = this;
        var rootNode = me.getRootNode();
        //变量树中的FixedNavItemDto节点，取出数据
        var result = me.recordData || {
            productConfigViewId: me.productViewConfigId,
            description: null,
            builderViewConfigDomain: null,
            editViewConfigs: [],
            defaultThemes: null,
            _id: null
        };
        result.clazz = 'com.qpp.cgp.domain.product.config.view.builder.dto.v3.OrdinaryBuilderViewConfigDTO';
        result.editViewConfigs = [];
        rootNode.cascadeBy(function (node) {
            var editViewConfigDTO = node.get('editViewConfigDTO');
            if (Ext.isEmpty(editViewConfigDTO) != true) {
                result.editViewConfigs.push(editViewConfigDTO);
            }
        })
        var defaultThemes = Ext.getCmp('defaultThemes');
        result.defaultThemes = defaultThemes.getValue() || null;
        return result;
    },
    objectValueEqual: function (val1, val2) {
        var me = this;
        var metaData1 = null;
        var metaData2 = null;
        var isValid = true;
        try {
            if (Ext.Object.isEmpty(val1) || Ext.Object.isEmpty(val2)) {
                if (Ext.Object.isEmpty(val1) && Ext.Object.isEmpty(val2)) {
                    return true;
                } else {
                    metaData1 = val1;
                    metaData2 = val2;
                    isValid = false;
                    throw '两元素数据值不同';
                }
            }
            var val1PropertyNameArray = Object.getOwnPropertyNames(val1);//获取到对象中所有的属性名的数组
            var val2PropertyNameArray = Object.getOwnPropertyNames(val2);//获取到对象中所有的属性名的数组
            if (val1PropertyNameArray.length != val2PropertyNameArray.length) {
                metaData1 = val1;
                metaData2 = val2;
                isValid = false;
                throw '两对象元素数量不同';
            }
            for (var i = 0; i < val1PropertyNameArray.length; i++) {
                var propName = val1PropertyNameArray[i];
                var propA = val1[propName];
                var propB = val2[propName];
                if ((typeof (propA) === 'object')) {
                    if (me.objectValueEqual(propA, propB)) {
                        //return true
                    } else {
                        isValid = false;
                        metaData1 = val1;
                        metaData2 = val2;
                        throw '两元素数据值不同';
                    }
                } else {
                    if (propA == propB) {

                    } else {
                        metaData1 = {
                            [propName]: propA
                        };
                        metaData2 = {
                            [propName]: propB
                        };
                        isValid = false;
                        throw '两元素数据值不同';
                    }
                }
            }
        } catch (e) {
            console.log(e);
            console.log('val1---------------');
            console.log(metaData1);
            console.log('val2---------------');
            console.log(metaData2);
        }
        return isValid;
    },
    initComponent: function () {
        var me = this;
        var editViewConfigs = me.recordData ? me.recordData.editViewConfigs : null;
        var storeName = 'CGP.product.view.productconfig.productviewconfig.view.navigationV3.store.NavigationStore';
        if (JSGetQueryString('version') == 'v4') {
            storeName = 'CGP.product.view.productconfig.productviewconfig.view.navigationV4.store.NavigationStore';
        }
        var store = Ext.create(storeName, {
            navigationId: JSGetQueryString('navigationId'),
            storeId: 'navigationStore',
            root: {
                id: 0,
                name: 'root'
            }
        });
        me.store = store;
        store.on('load', function (store, node, records) {
            Ext.Array.each(records, function (item) {
                var type = item.get('clazz');
                if (type.split('.').pop() == 'FixedNavItemDTO' || type.split('.').pop() == 'DynamicNavItemDTO') {
                    item.set('icon', path + 'ClientLibs/extjs/resources/themes/images/ux/node.png');
                    if (editViewConfigs) {
                        for (var i = 0; i < me.recordData.editViewConfigs.length; i++) {
                            var editViewConfig = me.recordData.editViewConfigs[i];
                            if (item.get('id') == editViewConfig.navItemId) {
                                //后来又加了个Id属性
                                Ext.isEmpty(editViewConfig.id) ? (editViewConfig.id = JSGetCommonKey()) : null;
                                item.set('editViewConfigDTO', editViewConfig);
                                continue;
                            }
                        }
                    }
                } else {
                    item.set('icon', path + 'ClientLibs/extjs/resources/themes/images/ux/category.png');
                }
            });
        });
        me.tbar = {
            layout: {
                type: 'column',
                columns: 4
            },
            defaults: {
                width: 80,
                margin: '5 5 0 0',
            },
            items: [
                {
                    xtype: 'container',
                    layout: 'hbox',
                    width: '100%',
                    colspan: 4,
                    items: [
                        {
                            xtype: 'combo',
                            editable: false,
                            fieldLabel: i18n.getKey('defaultTheme'),
                            itemId: 'defaultThemes',
                            name: 'defaultThemes',
                            id: 'defaultThemes',
                            displayField: 'display',
                            haveReset: true,
                            valueField: 'value',
                            flex: 1,
                            readOnly: true,
                            labelWidth: 80,
                            value: me.recordData ? me.recordData.defaultThemes : null,
                            store: {
                                fields: ['display', "value"],
                                data: [
                                    {
                                        display: 'bgm', value: 'bgm'
                                    },
                                    {
                                        display: 'ps', value: 'ps'
                                    },
                                    {
                                        display: 'qpmn', value: 'qpmn'
                                    },
                                    {
                                        display: '无主题', value: null
                                    }
                                ]
                            }
                        },
                        {
                            xtype: 'button',
                            text: i18n.getKey('修改主题'),
                            iconCls: 'icon_save',
                            width: 80,
                            margin: '0 5',
                            ui: 'default-toolbar-small',
                            handler: function (button) {

                                var deal = function () {
                                    var treepanel = button.ownerCt.ownerCt.ownerCt;
                                    var centerPanel = treepanel.ownerCt.getComponent('centerBuilderViewConfigPanel');
                                    if (centerPanel.items.items[0].items.length > 0) {
                                        //右边有详情信息了
                                        var tbar = centerPanel.getDockedItems('toolbar[dock="top"]')[0];
                                        var saveBtn = tbar.getComponent('saveBtn');
                                        saveBtn.handler(saveBtn);
                                    } else {
                                        var result = treepanel.getValue();
                                        var controller = Ext.create('CGP.product.view.productconfig.productviewconfig.view.viewconfigv3.controller.Controller');
                                        controller.saveBuilderViewConfigDTO(treepanel.ownerCt, result, null);
                                    }
                                };
                                var win = Ext.create('Ext.window.Window', {
                                    title: '选择主题',
                                    modal: true,
                                    constrain: true,
                                    layout: {
                                        type: 'vbox',
                                        align: 'center',
                                        pack: 'center'
                                    },
                                    items: [
                                        {
                                            xtype: 'combo',
                                            editable: false,
                                            fieldLabel: i18n.getKey('defaultTheme'),
                                            itemId: 'defaultThemes',
                                            name: 'defaultThemes',
                                            displayField: 'display',
                                            haveReset: true,
                                            valueField: 'value',
                                            allowBlank: false,
                                            margin: '10 25',
                                            width: 350,
                                            labelWidth: 80,
                                            store: {
                                                fields: ['display', "value"],
                                                data: [
                                                    {
                                                        display: 'bgm', value: 'bgm'
                                                    },
                                                    {
                                                        display: 'ps', value: 'ps'
                                                    },
                                                    {
                                                        display: 'qpmn', value: 'qpmn'
                                                    },
                                                    {
                                                        display: '无主题', value: null
                                                    }
                                                ]
                                            }
                                        }
                                    ],
                                    bbar: {
                                        xtype: 'bottomtoolbar',
                                        saveBtnCfg: {
                                            handler: function (btn) {
                                                var defaultTheme = btn.ownerCt.ownerCt.getComponent('defaultThemes');
                                                Ext.getCmp('defaultThemes').setValue(defaultTheme.getValue());
                                                deal();
                                                win.close();
                                            }
                                        }
                                    }
                                });
                                win.show();
                            }
                        }
                    ]
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('expandAll'),
                    iconCls: 'icon_expandAll',
                    count: 0,
                    handler: function (btn) {
                        var treepanel = btn.ownerCt.ownerCt;
                        if (btn.count % 2 == 0) {
                            treepanel.expandAll();
                            btn.setText(i18n.getKey('collapseAll'));
                            btn.setIconCls('icon_collapseAll');

                        } else {
                            treepanel.collapseAll();
                            btn.setText(i18n.getKey('expandAll'));
                            btn.setIconCls('icon_expandAll');
                        }
                        btn.count++;
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('refresh'),
                    iconCls: 'icon_reset',
                    handler: function (button) {
                        var treepanel = button.ownerCt.ownerCt;
                        treepanel.getSelectionModel().deselectAll();
                        var centerPanel = treepanel.ownerCt.getComponent('centerBuilderViewConfigPanel');
                        button.setDisabled(true);
                        centerPanel.refreshData();
                        me.store.load({
                            callback: function () {
                                button.setDisabled(false);
                                treepanel.expandAll();
                            }
                        });
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('component') + i18n.getKey('manager'),
                    iconCls: 'icon_config',
                    flex: 1,
                    handler: function (btn) {
                        var componentArr = window.componentArr;
                        var navigationTree = Ext.getCmp('navigationTree');
                        var centerPanel = navigationTree.ownerCt.getComponent('centerBuilderViewConfigPanel');
                        if (centerPanel.record) {
                            if (centerPanel.isValid()) {

                            } else {
                                Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('右侧组件配置必须完备'));
                                //直接返回null
                                return null;
                            }
                        }
                        var currentData = navigationTree.ownerCt.getCurrentValue();
                        if (currentData) {
                            var nextWin = Ext.create('CGP.product.view.productconfig.productviewconfig.view.viewconfigv3.view.managecomponent.ManageComponentInstanceWin', {
                                lastWin: null,
                                pathStr: null,
                                centerBuilderViewConfigPanel: null,
                                navigationTree: navigationTree,
                                title: i18n.getKey('component') + i18n.getKey('manager'),
                                componentInstanceArr: componentArr,
                                treePanelCfg: {},
                                allowCreate: true,
                                bbarCfg: {
                                    hidden: true
                                }
                            });
                            nextWin.show();
                        }
                    }
                },
            ]
        };
        me.columns = [
            {
                xtype: 'treecolumn',
                text: i18n.getKey('name'),
                flex: 3,
                dataIndex: 'name',
                //locked: true,
                renderer: function (value, metadata, record) {
                    var name = !Ext.isEmpty(record.get("description")) ? record.get("description") : record.get("displayNameKey");
                    return name + '<' + record.get('id') + '>' + '[' + record.get('clazz').split('.').pop() + ']';
                }
            }
        ];
        me.listeners = {
            beforeselect: function (rowModel, record, index) {
                console.log('select');
                //检查是否未保存,就选择其他记录
                console.log('deselect');
                var leftNavigation = rowModel.view.ownerCt;
                var deselectRecord = leftNavigation.deselectRecord;
                var centerPanel = leftNavigation.ownerCt.getComponent('centerBuilderViewConfigPanel');
                var saveBtn = centerPanel.getDockedItems('toolbar[dock="top"]')[0].getComponent('saveBtn');
                if (deselectRecord) {
                    if (deselectRecord.get('clazz') == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v3.FixedNavItemDTO' ||
                        deselectRecord.get('clazz') == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v3.DynamicNavItemDTO' ||
                        deselectRecord.get('clazz') == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.FixedNavItemDTO' ||
                        deselectRecord.get('clazz') == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.DynamicNavItemDTO') {
                        var editViewConfigDTO = deselectRecord.get('editViewConfigDTO');
                        if (Ext.isEmpty(centerPanel.record)) {
                            return true;
                        }
                        var newEditViewConfigDTO = centerPanel.getValue();
                        if (Ext.isEmpty(editViewConfigDTO)) {
                            //新建
                            if (Ext.isEmpty(newEditViewConfigDTO)) {
                                return true;
                            } else {
                                Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('是否保存组件配置?'), function (selector) {
                                    if (selector == 'yes') {
                                        deselectRecord.set('editViewConfigDTO', newEditViewConfigDTO);
                                        leftNavigation.deselectRecord = null;
                                        var result = saveBtn.handler();
                                        result ? rowModel.select(record) : null;
                                    } else {
                                        leftNavigation.deselectRecord = null;
                                        rowModel.select(record);
                                        //centerPanel.refreshData(deselectRecord.getData(), deselectRecord);
                                    }
                                })
                                return false;
                            }
                        } else {
                            if (leftNavigation.objectValueEqual(editViewConfigDTO, newEditViewConfigDTO)) {
                                return true;
                            } else {
                                Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('是否保存组件配置?'), function (selector) {
                                    if (selector == 'yes') {
                                        deselectRecord.set('editViewConfigDTO', newEditViewConfigDTO);
                                        leftNavigation.deselectRecord = null;
                                        var result = saveBtn.handler();
                                        result ? rowModel.select(record) : null;
                                    } else {
                                        leftNavigation.deselectRecord = null;
                                        rowModel.select(record);
                                        //centerPanel.refreshData(deselectRecord.get('editViewConfigDTO'), deselectRecord);
                                    }
                                })
                                return false;
                            }
                        }
                    }
                }
            },
            beforedeselect: function (rowModel, record, index) {
                var leftNavigation = rowModel.view.ownerCt;
                leftNavigation.deselectRecord = record;
            },
            select: function (rowModel, record) {
                var clazz = record.get('clazz');
                var centerPanel = rowModel.view.ownerCt.ownerCt.getComponent('centerBuilderViewConfigPanel');
                if (clazz == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v3.FixedNavItemDTO' ||
                    clazz == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.FixedNavItemDTO') {
                    centerPanel.refreshData(record.get('editViewConfigDTO') || {}, record)
                } else {
                    centerPanel.refreshData();
                }
            },
            itemexpand: function (node) {
                if (node.childNodes.length > 0) {//展开节点时，更改父节点图标样式
                    //node.getUI().getIconEl().src="../themes/images/default/editor/edit-word-text.png";
                }
                //更改当前节点下的所有子节点的图标
                //node.set('iconCls','icon_config');
                for (var i = 0, len = node.childNodes.length; i < len; i++) {
                    var curChild = node.childNodes[i];
                    var type = curChild.get('clazz');
                    var isLeaf = curChild.get('isLeaf');
                    if (type.split('.').pop() == 'FixedNavItemDTO' || type.split('.').pop() == 'DynamicNavItemDTO') {
                        curChild.set('icon', path + 'ClientLibs/extjs/resources/themes/images/ux/node.png');
                    } else {
                        curChild.set('icon', path + 'ClientLibs/extjs/resources/themes/images/ux/category.png');
                    }
                }
            },
            afterrender: function () {
                var me = this;
                me.expandAll();
            }
        };
        me.callParent();
    }
});
