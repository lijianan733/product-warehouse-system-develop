/**
 * @author xiu
 * @date 2023/11/24
 */
Ext.define('CGP.attributechange.view.CreateAffectList', {
    extend: 'Ext.Viewport',
    alias: 'widget.createAffectList',
    layout: 'fit',
    type: null,
    allowScroll: true,
    initComponent: function () {
        var me = this,
            {type} = me,
            controller = Ext.create('CGP.attributechange.controller.Controller'),
            defaultValue = Ext.create('CGP.attributechange.default.AffectListDefault'),
            {config} = defaultValue;

        // 初始化数据
        const {
            id,
            productId,
            productType,
            operatorInfo,
            attributeVersionId,
            configurableProductId,
            attrsModifyOperationsId,
        } = config;

        var typeGather = {
                operatorHistoryList: {
                    title: '',
                    attributeMapStore: Ext.create('CGP.attributechange.store.AttrsModifyOpertionsStore', {
                        params: {
                            filter: Ext.JSON.encode([
                                {
                                    name: 'attrOperations._id',
                                    type: 'array',
                                    value: [+id]
                                    // value: [56995357]
                                },
                                {
                                    name: 'clazz',
                                    type: 'string',
                                    value: 'com.qpp.cgp.domain.product.attribute.modify.conflict.AttrMappingConfigConflictRecord'
                                }
                            ])
                        }
                    }),
                    materialMapStore: Ext.create('CGP.attributechange.store.MaterialModifyOpertionsStore', {
                        params: {
                            filter: Ext.JSON.encode([
                                {
                                    name: 'attrOperations._id',
                                    type: 'array',
                                    value: [+id],
                                    // value: [57082607],
                                },
                                {
                                    name: 'clazz',
                                    type: 'string',
                                    value: 'com.qpp.cgp.domain.product.attribute.modify.conflict.material.MaterialMappingConfigConflictRecord'
                                }
                            ])
                        }
                    }),
                    hideFun: function (comp) {
                        const me = this,
                            panel = comp.getComponent('panel'),
                            toolbar = panel.getDockedItems('toolbar[dock="top"]')[0],
                            operatorInfoComp = toolbar.getComponent('operatorInfo'),
                            materialMap = panel.getComponent('materialMap'),
                            materialSplitBar = materialMap.getComponent('splitbar'),
                            materialLogic = materialSplitBar.getComponent('materialLogic'),
                            attributeMap = panel.getComponent('attributeMap'),
                            attributeSplitBar = attributeMap.getComponent('splitbar'),
                            attributeLogic = attributeSplitBar.getComponent('attributeLogic'),
                            hideCompTogether = [attributeLogic, operatorInfoComp, toolbar];

                        // 隐藏组件
                        hideCompTogether.forEach(item => {
                            item.setVisible(true);
                        });

                        operatorInfoComp.diySetValue(operatorInfo);
                        JSSetLoading(true);
                        setTimeout(() => {
                            JSSetLoading(false);
                            attributeMap.setVisible(attributeMapStore.getCount());
                            materialMap.setVisible(materialMapStore.getCount());
                        }, 1000)
                    }
                },
                operatorHistoryAllList: {
                    title: '',
                    attributeMapStore: Ext.create('CGP.attributechange.store.AttrsModifyOpertionsStore', {
                        params: {
                            filter: Ext.JSON.encode([
                                {
                                    name: "attrsModifyOperation._id",
                                    type: "number",
                                    value: +attrsModifyOperationsId,
                                    // value: 55743380
                                },
                                {
                                    name: 'clazz',
                                    type: 'string',
                                    value: 'com.qpp.cgp.domain.product.attribute.modify.conflict.AttrMappingConfigConflictRecord'
                                }
                            ])
                        }
                    }),
                    materialMapStore: Ext.create('CGP.attributechange.store.MaterialModifyOpertionsStore', {
                        params: {
                            filter: Ext.JSON.encode([
                                {
                                    name: "attrsModifyOperation._id",
                                    type: "number",
                                    value: +attrsModifyOperationsId,
                                    // value: 57082606
                                },
                                {
                                    name: 'clazz',
                                    type: 'string',
                                    value: 'com.qpp.cgp.domain.product.attribute.modify.conflict.material.MaterialMappingConfigConflictRecord'
                                }
                            ])
                        }
                    }),
                    hideFun: function (comp) {
                        const me = this,
                            panel = comp.getComponent('panel'),
                            toolbar = panel.getDockedItems('toolbar[dock="top"]')[0],
                            materialMap = panel.getComponent('materialMap'),
                            materialSplitBar = materialMap.getComponent('splitbar'),
                            materialLogic = materialSplitBar.getComponent('materialLogic'),
                            attributeMap = panel.getComponent('attributeMap'),
                            attributeSplitBar = attributeMap.getComponent('splitbar'),
                            attributeLogic = attributeSplitBar.getComponent('attributeLogic'),
                            hideCompTogether = [attributeLogic];

                        // 隐藏组件
                        hideCompTogether.forEach(item => {
                            item.setVisible(true);
                        })
                        JSSetLoading(true);
                        setTimeout(() => {
                            JSSetLoading(false);
                            attributeMap.setVisible(attributeMapStore.getCount());
                            materialMap.setVisible(materialMapStore.getCount());
                        }, 1000)
                    }
                },
            },
            selectType = typeGather[type],
            {title, attributeMapStore, materialMapStore} = selectType;

        me.items = [
            {
                xtype: 'panel',
                itemId: 'panel',
                title: title,
                tbar: {
                    hidden: true,
                    items: [
                        {
                            xtype: 'displayfield',
                            itemId: 'operatorInfo',
                            margin: '0 10 0 10',
                            hidden: true,
                            diySetValue: function (data) {
                                var me = this;
                                me.setValue(JSCreateFont('orange', true, data));
                            },
                        },
                    ]
                },
                autoScroll: true,
                layout: 'vbox',
                items: [
                    {
                        xtype: 'container',
                        itemId: 'attributeMap',
                        width: '100%',
                        items: [
                            {
                                xtype: 'splitbar',
                                itemId: 'splitbar',
                                width: '100%',
                                margin: '10 0',
                                items: [
                                    {
                                        xtype: 'displayfield',
                                        value: '<font color="green" style="font-weight: bold">属性映射影响</font>',
                                    },
                                    {
                                        xtype: 'atag_displayfield',
                                        itemId: 'attributeLogic',
                                        value: '<a href="#" style="color: #551aa9">逻辑校验表单</a>',
                                        margin: '0 5 0 10',
                                        tooltip: '逻辑校验表单',
                                        hidden: true,
                                        clickHandler: function () {
                                            var me = this;
                                            JSOpen({
                                                id: 'CGPPlaceOrderpage',
                                                url: path + "partials/product/VerifyProductAttributeConfigByAttrVersion.html" +
                                                    "?productId=" + productId +
                                                    '&attrVersion=' + attributeVersionId +
                                                    '&access_token=' + Ext.util.Cookies.get('token'),
                                                title: i18n.getKey('验证产品属性配置表单'),
                                                refresh: true
                                            })
                                        }
                                    },
                                ]
                            },
                            {
                                xtype: 'grid',
                                itemId: 'grid',
                                header: false,
                                autoScroll: true,
                                width: '80%',
                                maxHeight: 500,
                                margin: '5 25',
                                store: attributeMapStore,
                                columns: [
                                    {
                                        xtype: 'rownumberer',
                                        width: 45
                                    },
                                    {
                                        sortable: false,
                                        dataIndex: 'attributeOperateV2',
                                        text: i18n.getKey('属性操作'),
                                        width: '20%',
                                        minWidth: 100,
                                    },
                                    {
                                        dataIndex: 'linkName',
                                        sortable: false,
                                        text: i18n.getKey('link'),
                                        width: '20%',
                                        minWidth: 100,
                                    },
                                    {
                                        xtype: 'atagcolumn',
                                        text: i18n.getKey('影响目标'),
                                        dataIndex: 'affectType',
                                        width: '20%',
                                        sortable: false,
                                        getDisplayName: function (value, metaData, record) {
                                            metaData.tdAttr = 'data-qtip="跳转至_属性映射"';
                                            return '<a href="#" style="color: blue">' + value + '</a>'
                                        },
                                        clickHandler: function (value, metadata, record) {
                                            var productAttributeMapping = record.get('productAttributeMapping');
                                            var mappingId = productAttributeMapping._id;
                                            var clazz = productAttributeMapping.clazz;
                                            if (value === '单向属性映射' || value === '双向属性值映射') {
                                                JSOpen({
                                                    id: 'bothWayAttributePropertyRelevanceConfig',
                                                    url: path + "partials/product/bothwayattributemapping/main.html" +
                                                        "?productId=" + productId +
                                                        "&attributeVersionId=" + attributeVersionId +
                                                        "&mappingId=" + mappingId,
                                                    title: i18n.getKey('bothWayAttributeRegulationConfig') + '(' + i18n.getKey('product') + ':' + productId + ')',
                                                    refresh: true
                                                });
                                            } else {
                                                controller.openAttributeSingleWayRegulationVersion2(productId, mappingId, clazz, value, attributeVersionId)
                                            }
                                        },
                                    },
                                    {
                                        text: i18n.getKey('影响详细'),
                                        dataIndex: 'affectDetails',
                                        minWidth: 150,
                                        flex: 1,
                                        sortable: false,
                                        renderer: function (value, metaData, record, row, col, store, view) {
                                            var affectTarget = record.get('affectTargetName'),
                                                result = [];

                                            affectTarget.forEach(item => {
                                                const {target, type, index} = item;

                                                if (typeof index === 'number') {
                                                    result.push(`${type}中第${index}项映射受到了影响`)
                                                } else {
                                                    result.push(`${type}受到了影响`)
                                                }
                                            })
                                            return JSAutoWordWrapStr(result.join('; <br><br>'))
                                        }
                                    },
                                ],
                                bbar: {
                                    xtype: 'pagingtoolbar',
                                    store: attributeMapStore,
                                    displayInfo: true, // 是否 ? 示， 分 ? 信息
                                    displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                                    emptyMsg: i18n.getKey('noData')
                                }
                            },
                        ]
                    },
                    {
                        xtype: 'container',
                        itemId: 'materialMap',
                        width: '100%',
                        items: [
                            {
                                xtype: 'splitbar',
                                itemId: 'splitbar',
                                width: '100%',
                                margin: '10 0',
                                items: [
                                    {
                                        xtype: 'displayfield',
                                        value: '<font color="green" style="font-weight: bold">物料映射影响</font>',
                                    },
                                    {
                                        xtype: 'atag_displayfield',
                                        itemId: 'materialLogic',
                                        value: '<a href="#" style="color: #551aa9">逻辑校验表单</a>',
                                        margin: '0 5 0 10',
                                        tooltip: '逻辑校验表单',
                                        hidden: true,
                                        clickHandler: function () {
                                            var me = this;

                                            controller.productConfig(productId, productType, configurableProductId, attributeVersionId);
                                        }
                                    },
                                ]
                            },
                            {
                                xtype: 'grid',
                                itemId: 'grid',
                                width: '80%',
                                store: materialMapStore,
                                header: false,
                                autoScroll: true,
                                maxHeight: 500,
                                columns: [
                                    {
                                        xtype: 'rownumberer',
                                        width: 45
                                    },
                                    {
                                        sortable: false,
                                        dataIndex: 'attributeOperateV2',
                                        text: i18n.getKey('属性操作'),
                                        width: '20%',
                                        minWidth: 100,
                                    },
                                    {
                                        xtype: 'atagcolumn',
                                        text: i18n.getKey('影响目标'),
                                        dataIndex: 'affectDetails',
                                        width: '30%',
                                        minWidth: 300,
                                        sortable: false,
                                        getDisplayName: function (value, metaData, record) {
                                            const materialMapping = record.get('materialMapping'),
                                                {materialPath} = materialMapping;
                                            metaData.tdAttr = 'data-qtip="跳转至_影响目标"';
                                            /* return JSCreateHTMLTable([
                                                 {
                                                     title: value,
                                                     value: '<a href="#" style="color: #551aa9">跳转</a>'
                                                 }
                                             ])*/
                                            return JSAutoWordWrapStr(value);
                                        },
                                        clickHandler: function (value, metadata, record) {
                                            JSOpen({
                                                id: 'productconfig_' + productId,
                                                url: path + "partials/product/productconfig/productconfig.html" +
                                                    "?productId=" + productId +
                                                    '&productConfigId=' + 56986407 +
                                                    '&productType=' + productType +
                                                    '&isLock=' + 'isLock' +
                                                    '&attributeVersionId=' + attributeVersionId +
                                                    '&configurableProductId=' + (configurableProductId ? configurableProductId : ''),
                                                title: i18n.getKey('product') + i18n.getKey('config') +
                                                    '(' + i18n.getKey('productCode') + ':' + productId + ')' +
                                                    (attributeVersionId ? ('(' + i18n.getKey('属性版本') + ':' + attributeVersionId + ')') : ''),
                                                refresh: true
                                            });
                                        },
                                    },
                                    {
                                        text: i18n.getKey('影响详细'),
                                        dataIndex: 'affectDetails',
                                        minWidth: 150,
                                        flex: 1,
                                        sortable: false,
                                        renderer: function (value, metaData, record, row, col, store, view) {
                                            var affectTarget = record.get('affectTargetName'),
                                                result = [];

                                            function getErrorTypeInfo(materialType) {
                                                const targetGather = {
                                                    OptionalBOMItemMappingDTOConfig: {
                                                        text: '可选件',
                                                    },
                                                    FixedBOMItemMappingDTOConfig: {
                                                        text: '固定件',
                                                    },
                                                    UnassignBOMItemMappingDTOConfig: {
                                                        text: '特定件',
                                                    }
                                                }
                                                return targetGather[materialType];
                                            }

                                            affectTarget.forEach(item => {
                                                const {target, type, index} = item,
                                                    errorTypeInfo = getErrorTypeInfo(target);

                                                if (errorTypeInfo) {
                                                    result.push(`${type}中第${index + 1}项映射(${errorTypeInfo['text']})受到了影响`)

                                                } else {
                                                    result.push(`${type}受到了影响`)
                                                }
                                            })
                                            return JSAutoWordWrapStr(result.join('; <br><br>'))
                                        }
                                    },
                                ],
                                margin: '5 25',
                                bbar: {
                                    xtype: 'pagingtoolbar',
                                    store: materialMapStore,
                                    displayInfo: true, // 是否 ? 示， 分 ? 信息
                                    displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                                    emptyMsg: i18n.getKey('noData')
                                }
                            },
                        ]
                    },
                ]
            },
        ];
        me.callParent();
        me.on('afterrender', function (comp) {
            selectType.hideFun(comp);
        })
    },
})