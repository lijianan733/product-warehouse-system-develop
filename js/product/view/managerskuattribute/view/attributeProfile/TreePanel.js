/**
 * @author xiu
 * @date 2024/9/23
 */
Ext.syncRequire([
    'CGP.rttypes.model.RtType',
    'CGP.product.view.productattributeprofile.model.ProfileModel',
    'CGP.product.view.managerskuattribute.view.attributeProfile.store.ProfileTreeStore'
]);
Ext.apply(Ext.form.field.VTypes, {
    number: function (val, field) {
        return Ext.isNumber(parseInt(val));
    },
    numberText: '请输入正确的id',
    numberMask: /^\d$/
});

Ext.define("CGP.product.view.managerskuattribute.view.attributeProfile.TreePanel", {
    extend: "Ext.tree.Panel",
    region: 'west',
    width: 380,
    config: {
        rootVisible: false,
        useArrows: true,
        viewConfig: {
            stripeRows: true,
            enableTextSelection: true
        }
    },
    autoScroll: true,
    children: null,
    itemId: 'rtTypeTree',
    title: i18n.getKey('Profile属性视角'),
    setStoreLoad: function () {
        var me = this,
            productId = JSGetQueryString('productId'),
            versionedAttributeId = JSGetQueryString('versionedAttributeId'),
            controller = Ext.create('CGP.product.view.managerskuattribute.controller.Controller'),
            attributeProfile = controller.getAttributeProfile(productId, versionedAttributeId),
            attributeProfileTree = controller.convertTreeStoreData(attributeProfile),
            // 重新获取值
            newAttributeProfile = {
                expanded: true,
                children: attributeProfileTree
            },
            // 获取选中位置
            selectedNode = me.getSelectionModel().getSelection()[0],
            nodeId = selectedNode.data._id,
            newNode = me.store.getNodeById(nodeId);

        JSSetLoading(true);
        setTimeout(() => {
            JSSetLoading(false);
            me.store.setRootNode(newAttributeProfile);
            me.getSelectionModel().select(newNode);
        }, 500)
    },
    initComponent: function () {
        var me = this,
            id = JSGetQueryString('id'),
            productId = JSGetQueryString('productId'),
            isSku = JSGetQueryString('isSku'),
            isSpecialSku = JSGetQueryString('isSpecialSku'),
            schemaVersion = JSGetQueryString('schemaVersion'),
            versionedAttributeId = JSGetQueryString('versionedAttributeId'),
            controller = Ext.create('CGP.product.view.managerskuattribute.controller.Controller'),
            attributeProfile = controller.getAttributeProfile(productId, versionedAttributeId),
            attributeProfileTree = controller.convertTreeStoreData(attributeProfile);

        me.store = Ext.create('Ext.data.TreeStore', {
            fields: [
                {
                    name: '_id',
                    type: 'string'
                },
                {
                    name: 'sort',
                    type: 'int'
                },
                {
                    name: 'name',
                    type: 'string'
                },
                {
                    name: 'displayName',
                    type: 'string',
                    convert: function (v, record) {
                        return record.data.name + '<' + record.data._id + '>';
                    }
                },
                {
                    name: 'productId',
                    type: 'int'
                },
                {
                    name: 'clazz',
                    type: 'string',
                    defaultValue: 'com.qpp.cgp.domain.attributeconfig.AttributeProfile'
                },
                {//唯一标识
                    name: 'code',
                    type: 'string',
                },
                {
                    name: 'groups',
                    type: 'array'
                },
                {
                    name: 'versionedAttribute',
                    type: 'object'
                },
                {
                    name: 'expanded',
                    type: 'boolean'
                },
                {
                    name: 'profileId',
                    type: 'number'
                },
                {
                    name: 'expanded',
                    type: 'boolean'
                },
                {
                    name: 'children',
                    type: 'array'
                },
                {
                    name: 'leaf',
                    type: 'boolean'
                }
            ],
            proxy: {
                type: 'memory',
                reader: {
                    idProperty: '_id'
                }
            },
            root: {
                expanded: true,
                children: attributeProfileTree
            }
        });

        // 添加图标
        me.store.on('load', function (store, node, records) {
            Ext.Array.each(records, function (item) {
                item.set('icon', '../material/category.png');
            });
        });

        me.tbar = {
            enableOverflow: true,
            layout: 'vbox',
            items: [
                {
                    xtype: 'uxfieldcontainer',
                    layout: 'hbox',
                    items: [
                        {
                            xtype: 'button',
                            text: i18n.getKey('切换管理属性视角'),
                            iconCls: 'icon_switch',
                            margin: '0 5 0 0',
                            handler: function () {
                                var id = JSGetQueryString('id'),
                                    versionedAttributeUrl = `partials/productattributeversion/manageattribute.html?id=${id}&productId=${productId}&isSpecialSku=${isSpecialSku}&isSku=${isSku}&attributeVersionId=${versionedAttributeId}&schemaVersion=${schemaVersion}`,
                                    productUrl = `partials/product/managerskuattribute.html?id=${productId}&isSpecialSku=${isSpecialSku}&isSku=${isSku}`,
                                    url = versionedAttributeId ? versionedAttributeUrl : productUrl;

                                JSOpen({
                                    id: 'managerskuattribute',
                                    url: path + `${url}`,
                                    title: i18n.getKey('管理可配置属性' + `(产品编号: ${productId})`),
                                    refresh: true
                                })
                            }
                        },
                        {
                            xtype: 'button',
                            iconCls: 'icon_refresh',
                            componentCls: "btnOnlyIcon",
                            tooltip: '刷新',
                            margin: '0 0 0 10',
                            handler: function () {
                                /*var me = this,
                                    treePanel = me.up('[itemId=rtTypeTree]'),
                                    treeStore = treePanel.store,
                                    filterParams = [],
                                    attributeProfile = controller.getAttributeProfile(productId, versionedAttributeId)

                                controller.getFilterAttributeProfileTree(attributeProfile, filterParams, treeStore);*/
                                location.reload();
                            }
                        }
                    ],
                },
                {
                    xtype: 'uxfieldcontainer',
                    layout: 'hbox',
                    defaults: {
                        labelWidth: 60,
                        width: 150,
                        margin: '5 5 5 0',
                        haveReset: true
                    },
                    items: [
                        {
                            xtype: 'trigger',
                            width: 180,
                            name: 'configId',
                            itemId: 'configId',
                            trigger1Cls: 'x-form-clear-trigger',
                            trigger2Cls: 'x-form-search-trigger',
                            checkChangeBuffer: 600,//延迟600毫秒
                            emptyText: '按可配置属性Id查询',
                            onTrigger1Click: function () {//按钮操作
                                var me = this;
                                var treePanel = me.up('[itemId=rtTypeTree]');
                                me.setValue(null);
                            },
                            onTrigger2Click: function () {//按钮操作
                                var me = this,
                                    treePanel = me.up('[itemId=rtTypeTree]'),
                                    value = me.getValue(),
                                    filterParams = [
                                        {
                                            "name": "id",
                                            "value": +value,
                                            "type": "number",
                                            "operator": "exactMatch"
                                        },
                                    ],
                                    attributeProfile = controller.getAttributeProfile(productId, versionedAttributeId);

                                controller.getFilterAttributeProfileTree(attributeProfile, filterParams, treePanel,me);
                            },
                        },
                        {
                            xtype: 'trigger',
                            width: 150,
                            name: 'code',
                            itemId: 'code',
                            trigger1Cls: 'x-form-clear-trigger',
                            trigger2Cls: 'x-form-search-trigger',
                            checkChangeBuffer: 600,//延迟600毫秒
                            emptyText: '按code查询',
                            onTrigger1Click: function () {//按钮操作
                                var me = this;
                                var treePanel = me.up('[itemId=rtTypeTree]');
                                me.setValue(null);
                            },
                            onTrigger2Click: function () {//按钮操作
                                var me = this,
                                    treePanel = me.up('[itemId=rtTypeTree]'),
                                    panel = treePanel.ownerCt,
                                    infoTab = panel.down('[itemId=infoTab]'),
                                    attributePanel = panel.down('[itemId=attributePanel]'),
                                    value = me.getValue(),
                                    filterParams = [
                                        {
                                            "name": "code",
                                            "value": value,
                                            "type": "string",
                                            "operator": "exactMatch"
                                        },
                                    ],
                                    attributeProfile = controller.getAttributeProfile(productId, versionedAttributeId);

                                controller.getFilterAttributeProfileTree(attributeProfile, filterParams, treePanel,me);
                            },
                        }
                    ]
                },
            ]
        };

        me.columns = [
            {
                xtype: 'treecolumn',
                text: i18n.getKey('name'),
                flex: 3,
                dataIndex: 'name',
                renderer: function (value, metadata, record) {
                    return record.get("name") + '<font color="green"><' + record.get('_id') + '></font>';
                }
            }
        ];

        me.listeners = {
            select: function (rowModel, record) {
                var leaf = record.data.leaf; // 是否为叶子节点
                leaf && rowModel.view.ownerCt.ownerCt.getComponent('infoTab').refreshData(record);
            },
            afterrender: function () {
                var rtTypeId = me.getQueryString('rtType');
                if (rtTypeId) {
                    me.expandAll();
                }
            }
        };

        me.callParent(arguments);
    },
    getQueryString: function (name) {
        var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)", "i");
        var r = window.location.search.substr(1).match(reg);
        if (r != null) return decodeURIComponent(r[2]);
        return null;
    }
});