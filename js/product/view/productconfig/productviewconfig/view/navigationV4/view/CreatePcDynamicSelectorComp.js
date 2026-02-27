/**
 * @author xiu
 * @date 2025/8/23
 */
Ext.Loader.syncRequire([
    'CGP.common.condition.store.ContentAttributeStore',
    'CGP.product.view.productconfig.productviewconfig.view.navigationV3.view.DiySelector',
    'CGP.product.view.productconfig.productviewconfig.view.navigationV3.view.LocationMVTGridCombo',
    'CGP.common.condition.view.ExpressionTextarea',
    'CGP.common.conditionv2.view.KeyValueField',
    'CGP.common.conditionv2.controller.MainController',
    'CGP.product.view.productconfig.productdesignconfig.view.simplifybomnodemanage.store.SimplifyBomNodeTreeStore',
    'CGP.product.view.productconfig.productviewconfig.view.navigationV3.view.CollectionGridField',
    'CGP.product.view.productconfig.productviewconfig.view.navigationV4.view.PCFilter'
])
Ext.define('CGP.product.view.productconfig.productviewconfig.view.navigationV4.view.CreatePcDynamicSelectorComp', {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: 'widget.pc_dynamic_selector',
    fieldLabel: i18n.getKey('PC动态选择器'),
    allowBlank: false,
    width: 1200,
    layout: 'fit',
    defaults: {},
    getErrors: function () {
        var me = this;
        return '数据必须完备';
    },
    diySetValue: function (data) {
        var me = this,
            uxfieldset = me.getComponent('uxfieldset');
        data && uxfieldset.setValue(data);
    },
    diyGetValue: function () {
        var me = this,
            uxfieldset = me.getComponent('uxfieldset');
        return uxfieldset.getValue();
    },
    getPCContextStore: function () {
        var normalContextStore = Ext.data.StoreManager.get('contentAttributeStore');
        var data = Ext.clone(normalContextStore.proxy.data);
        var arr = ['pcQty', 'pciQty', 'curNavItem'];
        arr.map(function (item) {
            var keyType = 'special';
            var valueType = (item == 'pcQty' || item == 'pciQty') ? 'Number' : 'Object';
            data.push({
                key: item,
                type: 'attribute',//无实际作用
                valueType: valueType,
                selectType: 'NON',
                attrOptions: [],
                required: false,
                isDesc: false,//是否为Design属性
                isSku: false,//boolean
                displayName: item,
                path: 'args.context',//该属性在上下文中的路径
                keyType: keyType,
                keyTypeDisplay: 'PC上下文',
                code: item,
                attributeInfo: {
                    id: item,
                    name: item,
                    valueType: 'Number',
                    code: item,
                    displayName: item,
                    attribute: {
                        valueType: 'Number',
                    }
                },
                name: item,
                id: item,
                allowArgsToAttrs: false,//是否允许转成attrs
            });
        });
        var pcContextStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
            data: data
        });
        return pcContextStore;
    },
    getAllMVTData: function (productViewConfigId) {
        //获取三种mvt,全部数据
        var allMVTData = [];
        var url = adminPath + `api/materialMvts/productConfigView/${productViewConfigId}/getAllMvt`;
        JSAjaxRequest(url, 'GET', false, false, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    allMVTData = responseText.data;
                }
            }
        });
        return allMVTData;
    },
    traverseBomNodeV2: function (node, currentPath) {
        var me = this,
            {sbomPath} = node,
            result = sbomPath

        if (sbomPath) {
            if (currentPath) {
                result = `${currentPath},${sbomPath}`
            }
            node.materialPath = result;
        }

        if (node?.children) {
            node?.children.forEach(item => {
                me.traverseBomNodeV2(item, result);
            });
        }
        return node;
    },
    /**
     * 递归查找树节点中匹配key-value的对象
     * @param {Object} treeNode 树节点对象
     * @param {string} key 要匹配的字段名
     * @param {string} value 要匹配的字段值
     * @returns {Array} 包含匹配对象的数组
     */
    findNodeByKeyValue: function (treeNode, key, value) {
        let me = this,
            materialPath = [],
            result = [];

        // 检查当前节点是否匹配
        if (treeNode[key] === value) {
            result.push(treeNode);
        }

        // 递归检查子节点
        if (treeNode.children && Array.isArray(treeNode.children)) {
            for (const child of treeNode.children) {
                materialPath = child.sbomPath.split(',')
                console.log(materialPath);
                result = result.concat(me.findNodeByKeyValue(child, key, value));
            }
        }

        return result;
    },
    initComponent: function () {
        var me = this,
            productId = JSGetQueryString('productId'), // 133829
            navigationId = JSGetQueryString('navigationId'), // 250013715
            productViewConfigId = JSGetQueryString('productViewConfigId'), // 58703968
            pcContextStore = me.getPCContextStore(productId),
            allMVTData = me.getAllMVTData(productViewConfigId),
            controller = Ext.create('CGP.product.view.productconfig.productviewconfig.view.navigationV4.controller.Controller'),
            simplifyBomNodeTreeStore = Ext.data.StoreManager.get('simplifyBomNodeTreeStore'),
            treeData = me.traverseBomNodeV2(JSTreeToRawData(simplifyBomNodeTreeStore)),
            localStore = Ext.create('Ext.data.TreeStore', {
                model: 'CGP.product.view.productconfig.productviewconfig.view.navigationV3.model.SimplifyBomNodeModel',
                root: Ext.clone(treeData),
            }),
            childTreeStore = Ext.create('Ext.data.TreeStore', {
                model: 'CGP.product.view.productconfig.productviewconfig.view.navigationV3.model.SimplifyBomNodeModel',
                root: Ext.clone(treeData),
            });

        me.items = [
            {
                xtype: 'uxfieldset',
                name: 'result',
                itemId: 'uxfieldset',
                layout: 'vbox',
                collapsible: false,
                legendItemConfig: {
                    deleteBtn: {
                        hidden: true,
                        disabled: false,
                    }
                },
                defaults: {
                    margin: '5 0'
                },
                items: [
                    {
                        xtype: 'combo',
                        name: 'clazz',
                        itemId: 'clazz',
                        editable: false,
                        fieldLabel: i18n.getKey('类型'),
                        width: 450,
                        allowBlank: false,
                        store: Ext.create('Ext.data.Store', {
                            fields: ['key', 'value'],
                            data: [
                                {
                                    key: '选择PMVT/SMVT/MMVT',
                                    value: 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.MaterialViewTypesCollectionSource'
                                },
                                {
                                    key: '选择PC',
                                    value: 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.PageContentsCollectionSource'
                                }
                            ]
                        }),
                        displayField: 'key',
                        valueField: 'value',
                        listeners: {
                            afterrender: function (comp) {
                                setTimeout(item => {
                                    // comp.setValue('com.qpp.cgp.domain.product.config.view.navigation.config.v4.MaterialViewTypesCollectionSource');
                                }, 1000)
                            },
                            change: function (comp, value) {
                                var container = comp.ownerCt,
                                    sbomNodeContainer = container.getComponent('sbomNodeContainer'),
                                    pcContainer = container.getComponent('pcContainer'),
                                    typeGather = {
                                        'com.qpp.cgp.domain.product.config.view.navigation.config.v4.MaterialViewTypesCollectionSource': function () {
                                            pcContainer.setVisible(false);
                                            pcContainer.setDisabled(true);
                                            sbomNodeContainer.setVisible(true);
                                            sbomNodeContainer.setDisabled(false);
                                        },
                                        'com.qpp.cgp.domain.product.config.view.navigation.config.v4.PageContentsCollectionSource': function () {
                                            pcContainer.setVisible(true);
                                            pcContainer.setDisabled(false);
                                            sbomNodeContainer.setVisible(false);
                                            sbomNodeContainer.setDisabled(true);
                                        },
                                    };

                                typeGather[value]();
                            }
                        }
                    },
                    {
                        xtype: 'uxfieldcontainer',
                        name: 'source',
                        itemId: 'pcContainer',
                        layout: 'vbox',
                        width: '100%',
                        defaults: {},
                        hidden: true,
                        allowBlank: false,
                        disabled: true,
                        items: [
                            {
                                xtype: 'textfield',
                                name: 'clazz',
                                itemId: 'clazz',
                                hidden: true,
                                allowBlank: true,
                                fieldLabel: i18n.getKey('clazz'),
                                diyGetValue: function () {
                                    return 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.MixMaterialViewTypesSource';
                                },
                            },
                            {
                                xtype: 'combo',
                                name: 'arrangement',
                                itemId: 'arrangement',
                                editable: false,
                                allowBlank: false,
                                width: 450,
                                fieldLabel: i18n.getKey('PC排布方式'),
                                store: Ext.create('Ext.data.Store', {
                                    fields: ['key', 'value'],
                                    data: [
                                        {
                                            key: 'alternating 根据mv的序，间隔显示pc',
                                            value: 'alternating'
                                        },
                                        {
                                            key: 'sequence 把每个MV下的PC填完，再到下一个',
                                            value: 'sequence'
                                        }
                                    ]
                                }),
                                displayField: 'key',
                                valueField: 'value',
                                listeners: {
                                    change: function (comp, value) {
                                        var container = comp.ownerCt,
                                            sequence = container.getComponent('sequence');

                                        sequence.setVisible(!!value);
                                        sequence.setDisabled(!value);
                                    }
                                }
                            },
                            {
                                xtype: 'gridfieldwithcrudv2',
                                fieldLabel: i18n.getKey('MVT列表'),
                                name: 'sequence',
                                itemId: 'sequence',
                                colspan: 2,
                                minHeight: 100,
                                maxHeight: 500,
                                width: '90%',
                                winConfig: {
                                    setValueHandler: function (data) {
                                        var win = this,
                                            form = win.getComponent('form');

                                        form.materialPath = data?.materialPath;
                                        form.setValue(data);
                                    },
                                    formConfig: {
                                        width: 600,
                                        defaults: {
                                            width: 450
                                        },
                                        items: [
                                            {
                                                xtype: 'textfield',
                                                name: 'clazz',
                                                itemId: 'clazz',
                                                hidden: true,
                                                allowBlank: true,
                                                fieldLabel: i18n.getKey('clazz'),
                                                value: 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.SingleMaterialViewTypeSource',
                                            },
                                            {
                                                xtype: 'numberfield',
                                                name: 'index',
                                                itemId: 'index',
                                                hidden: true,
                                                fieldLabel: i18n.getKey('序号'),
                                                value: 999
                                            },
                                            {
                                                xtype: 'location_mvt_gridcombo',
                                                name: 'mvtCode',
                                                itemId: 'mvtCode',
                                                fieldLabel: i18n.getKey('选择MVT'),
                                                displayField: 'code',
                                                valueField: 'code',
                                                editable: false,
                                                allowBlank: false,
                                                gotoConfigHandler: false,
                                                allMVTData: allMVTData,
                                                matchFieldWidth: false,
                                                productConfigDesignId: productViewConfigId,
                                                diyGetValue: function () {
                                                    return this.getSubmitValue()[0];
                                                },
                                                // 取不到design信息，故只能手动组数据
                                                //这个方法目前只在设置表单值用到
                                                diySetValue: function (data) {
                                                    var me = this,
                                                        form = me.ownerCt,
                                                        infoUrl = adminPath + `api/materialMvts/productConfigView/${productViewConfigId}/getAllMvt`,
                                                        getData = controller.getQuery(infoUrl),
                                                        materialPath = form.materialPath,
                                                        filters = [
                                                            {
                                                                name: "materialPath",
                                                                value: materialPath,
                                                                type: "string",
                                                                operator: "exactMatch"
                                                            },
                                                            {
                                                                name: "code",
                                                                value: data,
                                                                type: "string",
                                                                operator: "exactMatch"
                                                            }
                                                        ],
                                                        result = JSGetFilteredValues(filters, getData)[0];

                                                    me.setValue(result);
                                                },
                                                listeners: {
                                                    change: function (field, newValue, oldValue) {
                                                        var me = this;
                                                        var data = me.getArrayValue();
                                                        var material = me.ownerCt.getComponent('materialPath');
                                                        material.setValue(data?.materialPath);
                                                    }
                                                }
                                            },
                                            {
                                                xtype: 'textarea',
                                                name: 'materialPath',
                                                itemId: 'materialPath',
                                                readOnly: true,
                                                fieldStyle: 'background-color: silver',
                                                fieldLabel: i18n.getKey('物料路径'),
                                            },
                                            {
                                                xtype: 'pc_filter',
                                                name: 'pcFilter',
                                                itemId: 'pcFilter',
                                                width: '90%',
                                                pcContextStore: pcContextStore
                                            }
                                        ],
                                    },
                                },
                                gridConfig: {
                                    viewConfig: {
                                        listeners: {
                                            drop: function (node, Object, overModel, dropPosition, eOpts) {
                                                var view = this;
                                                this.store.suspendAutoSync();//挂起数据同步
                                                view.ownerCt.suspendLayouts();
                                                view.store.suspendEvents(true);//挂起事件粗触发，false表示丢弃事件，true表示阻塞事件队列*/
                                                var data = this.store.data.items;
                                                for (var i = 0; i < data.length; i++) {
                                                    data[i].index = i;
                                                    data[i].set('index', i);
                                                }
                                                this.store.sync({
                                                    callback: function () {
                                                        view.store.resumeEvents();//恢复事件触发
                                                        view.ownerCt.resumeLayouts();
                                                    }
                                                });//同步数据
                                            }
                                        },
                                        plugins: {
                                            ptype: 'gridviewdragdrop',
                                            enableRowNumberLineMove: true,//仅使用行号来移动行
                                        }
                                    },
                                    store: {
                                        xtype: 'store',
                                        autoSync: true,
                                        fields: [
                                            {name: 'clazz', type: 'string'},
                                            {name: 'mvtCode', type: 'string'},
                                            {name: 'materialPath', type: 'string'},
                                            {name: 'description', type: 'string'},
                                            {name: 'index', type: 'string'},
                                            {name: 'pcFilter', type: 'object'},
                                        ],
                                        sorters: [
                                            {property: 'index', direction: 'ASC'}
                                        ],
                                        data: []
                                    },
                                    tbar: {
                                        hiddenButtons: ['read', 'clear', 'config', 'help', 'export', 'import'],
                                        btnDelete: {
                                            xtype: 'displayfield',
                                            width: 200,
                                            value: '选中行号拖拽调整选项顺序',
                                            fieldStyle: {
                                                color: 'red'
                                            },
                                        }
                                    },
                                    columns: [
                                        {
                                            xtype: 'rownumberer',
                                            tdCls: 'vertical-middle',
                                            width: 60
                                        },
                                        {
                                            text: i18n.getKey('代码'),
                                            flex: 1,
                                            dataIndex: 'mvtCode',
                                        },
                                        {
                                            xtype: 'auto_bread_word_column',
                                            text: i18n.getKey('物料路径'),
                                            flex: 1,
                                            dataIndex: 'materialPath',
                                        },
                                        {
                                            xtype: 'atagcolumn',
                                            flex: 1,
                                            dataIndex: 'pcFilter',
                                            text: i18n.getKey('PC过滤'),
                                            getDisplayName: function (value, metaData, record) {
                                                return value ? '<a href="#">查看</a>' : '';
                                            },
                                            clickHandler: function (value, metaData, record) {
                                                var win = Ext.create('Ext.window.Window', {
                                                    layout: 'fit',
                                                    modal: true,
                                                    constrain: true,
                                                    title: i18n.getKey('PC筛选规则'),
                                                    width: 600,
                                                    height: 300,
                                                    items: [
                                                        {
                                                            xtype: 'pc_filter',
                                                            name: 'pcFilter',
                                                            itemId: 'pcFilter',
                                                            pcContextStore: pcContextStore
                                                        }
                                                    ],
                                                });
                                                win.show(null, function () {
                                                    var win = this;
                                                    var pcFilter = win.getComponent('pcFilter');
                                                    pcFilter.diySetValue(value);
                                                });
                                            }
                                        }
                                    ]
                                },
                            }
                        ]
                    },
                    {
                        xtype: 'uxfieldcontainer',
                        name: 'source',
                        itemId: 'sbomNodeContainer',
                        layout: 'vbox',
                        width: '100%',
                        defaults: {},
                        hidden: true,
                        disabled: true,
                        allowBlank: false,
                        items: [
                            {
                                xtype: 'textfield',
                                name: 'clazz',
                                itemId: 'clazz',
                                hidden: true,
                                allowBlank: true,
                                fieldLabel: i18n.getKey('clazz'),
                                diyGetValue: function () {
                                    return 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.SingleSBomNodesSource';
                                },
                            },
                            {
                                xtype: 'treecombo',
                                name: 'sbomNodeId',
                                itemId: 'sbomNodeId',
                                fieldLabel: i18n.getKey('sbomNode'),
                                //这里用其地方加载了的store
                                store: localStore,
                                tipInfo: '确定MVT列表的MVT可选范围,当MVT列表为空时,将默认使用该节点下所有的MVT!',
                                displayField: 'description',
                                valueField: '_id',
                                diySetValue: function (data) {
                                    var me = this;

                                    me.setValue(data?.toString());
                                    // 延迟设置显示值
                                    // setTimeout(item => {
                                    //     me.setRawValue(data?.toString());
                                    // }, 1000)
                                },
                                editable: false,
                                rootVisible: false,
                                multiselect: false,
                                allowBlank: false,
                                selectChildren: true,
                                width: 450,
                                treeWidth: 600,
                                extraListeners: {
                                    afterrender: function (comp) {
                                        this.expandAll();
                                    }
                                },
                                defaultColumnConfig: {
                                    renderer: function (value, metaData, record) {
                                        var id = record.get('_id'),
                                            description = record.get('description'),
                                            materialPath = record.get('materialPath');
                                        return `${description}(${id}) [路径:${materialPath}]`;
                                    }
                                },
                                listeners: {
                                    afterrender: function (comp) {
                                        console.log(comp);
                                    },
                                    change: function (comp, value) {
                                        var container = comp.ownerCt,
                                            newTreeData = Ext.clone(treeData),
                                            mvtSequence = container.getComponent('mvtSequence');
                                        mvtSequence.setVisible(!!value);
                                        mvtSequence.setDisabled(!value);
                                        childTreeStore.setRootNode(me.findNodeByKeyValue(newTreeData, '_id', value)[0])
                                    }
                                }
                            },
                            {
                                xtype: 'gridfieldwithcrudv2',
                                fieldLabel: i18n.getKey('MVT列表'),
                                name: 'mvtSequence',
                                itemId: 'mvtSequence',
                                minHeight: 100,
                                maxHeight: 500,
                                hidden: true,
                                disabled: true,
                                width: '90%',
                                winConfig: {
                                    setValueHandler: function (data) {
                                        var win = this,
                                            form = win.getComponent('form');

                                        form.materialPath = data?.materialPath;
                                        form.setValue(data);
                                    },
                                    formConfig: {
                                        width: 600,
                                        defaults: {
                                            width: 450
                                        },
                                        items: [
                                            {
                                                xtype: 'textfield',
                                                name: 'clazz',
                                                itemId: 'clazz',
                                                hidden: true,
                                                allowBlank: true,
                                                fieldLabel: i18n.getKey('clazz'),
                                                value: 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.MaterialViewTypeSequence',
                                            },
                                            {
                                                xtype: 'numberfield',
                                                name: 'index',
                                                itemId: 'index',
                                                hidden: true,
                                                fieldLabel: i18n.getKey('序号'),
                                                value: 999
                                            },
                                            {
                                                xtype: 'treecombo',
                                                name: 'materialPath',
                                                itemId: 'sbomNodeId',
                                                fieldLabel: i18n.getKey('可选子节点'),
                                                //这里用其地方加载了的store
                                                store: childTreeStore,
                                                displayField: 'description',
                                                valueField: '_id',
                                                haveReset: true,
                                                editable: false,
                                                rootVisible: true,
                                                multiselect: false,
                                                treeWidth: 600,
                                                diySetValue: function (data) {
                                                    if (data) {
                                                        var _me = this,
                                                            newTreeData = Ext.clone(treeData),
                                                            nodeDataItem = me.findNodeByKeyValue(newTreeData, 'materialPath', data)[0],
                                                            result = nodeDataItem?._id;

                                                        _me.setValue(result?.toString());
                                                        // 延迟设置显示值
                                                        // setTimeout(item => {
                                                        //     _me.setRawValue(result?.toString());
                                                        // }, 1000)
                                                    }
                                                },
                                                extraListeners: {
                                                    afterrender: function (comp) {
                                                        this.expandAll();
                                                    }
                                                },
                                                defaultColumnConfig: {
                                                    renderer: function (value, metaData, record) {
                                                        var id = record.get('_id'),
                                                            description = record.get('description'),
                                                            sbomPath = record.get('sbomPath'),
                                                            sbomPathText = sbomPath ? `[路径:${sbomPath}]` : '',
                                                            idText = description ? `(${id})` : id;

                                                        return `${description} ${idText} ${sbomPathText}`;
                                                    }
                                                },
                                                listeners: {
                                                    change: function (comp, value) {
                                                        var container = comp.ownerCt,
                                                            mvtCode = container.getComponent('mvtCode'),
                                                            url = adminPath + `api/abstractMaterialViewTypes/sbNode/${value}?page=1&limit=10000`,
                                                            getData = controller.getQuery(url);

                                                        mvtCode.setValue();
                                                        setTimeout(item => {
                                                            mvtCode.allMVTData = getData;
                                                            mvtCode.loadMVTData();
                                                        }, 1000)
                                                    }
                                                }
                                            },
                                            {
                                                xtype: 'location_mvt_gridcombo',
                                                name: 'mvtCode',
                                                itemId: 'mvtCode',
                                                fieldLabel: i18n.getKey('选择MVT'),
                                                displayField: 'code',
                                                valueField: 'code',
                                                editable: false,
                                                allowBlank: false,
                                                gotoConfigHandler: false,
                                                tipInfo: '若选中sbomNode配置了MVT,将以sbomNode配置的MVT为可选范围,若',
                                                // readOnly: true,
                                                allMVTData: allMVTData,
                                                matchFieldWidth: false,
                                                productConfigDesignId: productViewConfigId,
                                                diyGetValue: function () {
                                                    return this.getSubmitValue()[0];
                                                },
                                                diySetValue: function (data) {
                                                    var me = this,
                                                        form = me.ownerCt,
                                                        infoUrl = adminPath + `api/materialMvts/productConfigView/${productViewConfigId}/getAllMvt`,
                                                        getData = controller.getQuery(infoUrl),
                                                        materialPath = form.materialPath,
                                                        filters = [
                                                            {
                                                                name: "materialPath",
                                                                value: materialPath,
                                                                type: "string",
                                                                operator: "exactMatch"
                                                            },
                                                            {
                                                                name: "code",
                                                                value: data,
                                                                type: "string",
                                                                operator: "exactMatch"
                                                            }
                                                        ],
                                                        result = JSGetFilteredValues(filters, getData)[0];

                                                    me.setValue(result);
                                                },
                                                listeners: {
                                                    afterrender: function (comp) {
                                                        comp.allMVTData = [];
                                                    },
                                                    change: function (field, newValue, oldValue) {
                                                        var me = this,
                                                            data = me.getArrayValue(),
                                                            material = me.ownerCt.getComponent('materialPath');

                                                        material.setValue(data?.materialPath);
                                                    }
                                                }
                                            },
                                            {
                                                xtype: 'textarea',
                                                name: 'materialPath',
                                                itemId: 'materialPath',
                                                readOnly: true,
                                                fieldStyle: 'background-color: silver',
                                                fieldLabel: i18n.getKey('物料路径'),
                                            }
                                        ],
                                    },
                                },
                                gridConfig: {
                                    viewConfig: {
                                        enableTextSelection: true,
                                        listeners: {
                                            drop: function (node, Object, overModel, dropPosition, eOpts) {
                                                var view = this;
                                                this.store.suspendAutoSync();//挂起数据同步
                                                view.ownerCt.suspendLayouts();
                                                view.store.suspendEvents(true);//挂起事件粗触发，false表示丢弃事件，true表示阻塞事件队列*/
                                                var data = this.store.data.items;
                                                for (var i = 0; i < data.length; i++) {
                                                    data[i].index = i;
                                                    data[i].set('index', i);
                                                }
                                                this.store.sync({
                                                    callback: function () {
                                                        view.store.resumeEvents();//恢复事件触发
                                                        view.ownerCt.resumeLayouts();
                                                    }
                                                });//同步数据
                                            }
                                        },
                                        plugins: {
                                            ptype: 'gridviewdragdrop',
                                            dragText: 'Drag and drop to reorganize',
                                        }
                                    },
                                    store: Ext.create('Ext.data.Store', {
                                        autoSync: true,
                                        fields: [
                                            {name: 'clazz', type: 'string'},
                                            {name: 'mvtCode', type: 'string'},
                                            {name: 'materialPath', type: 'string'},
                                            {name: 'description', type: 'string'},
                                            {name: 'index', type: 'string'},
                                        ],
                                        sorters: [
                                            {property: 'index', direction: 'ASC'}
                                        ],
                                        data: [],
                                    }),
                                    tbar: {
                                        hiddenButtons: ['read', 'clear', 'config', 'help', 'export', 'import'],
                                        btnDelete: {
                                            xtype: 'displayfield',
                                            width: 200,
                                            value: '选中行号拖拽调整选项顺序',
                                            fieldStyle: {
                                                color: 'red'
                                            },
                                        }
                                    },
                                    columns: [
                                        {
                                            xtype: 'rownumberer',
                                            tdCls: 'vertical-middle',
                                            width: 60
                                        },
                                        {
                                            text: i18n.getKey('代码'),
                                            flex: 1,
                                            dataIndex: 'mvtCode',
                                        },
                                        {
                                            xtype: 'auto_bread_word_column',
                                            text: i18n.getKey('物料路径'),
                                            flex: 1,
                                            dataIndex: 'materialPath',
                                        },
                                    ]
                                },
                            }
                        ]
                    },
                ]
            }
        ];

        me.callParent();
    }
})
