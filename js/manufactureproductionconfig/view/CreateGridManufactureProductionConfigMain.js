/**
 * @author xiu
 * @date 2025/5/15
 */
Ext.Loader.syncRequire([
    'Ext.ux.grid.column.DateColumn',
])

Ext.define('CGP.manufactureproductionconfig.view.CreateGridManufactureProductionConfigMain', {
    extend: 'Ext.ux.ui.GridPage',
    alias: 'widget.createGridPage',
    block: 'manufactureproductionconfig',
    editPage: 'edit.html',
    i18nblock: i18n.getKey('生产基地配置'),
    initComponent: function () {
        var me = this,
            isSku = JSGetQueryString('isSku') === 'true',
            productId = JSGetQueryString('productId'),
            attributeVersionId = JSGetQueryString('attributeVersionId'),
            controller = Ext.create('CGP.manufactureproductionconfig.controller.Controller'),
            productLocations = controller.getProductLocations(),
            store = Ext.create('CGP.manufactureproductionconfig.store.ManufactureproductionconfigMainStore'),
            countriesStore = Ext.create('CGP.shippingquotationtemplatemanage.store.CountriesStore', {
                autoLoad: false,
            });

        me.config = {
            block: me.block,
            tbarCfg: {
                hiddenButtons: ['help', 'export', 'import'],
                btnCreate: {
                    handler: function () {
                        JSOpen({
                            id: 'gridmanufactureproductionconfig',
                            url: path + 'partials/manufactureproductionconfig/gridmanufactureproductionconfig.html' +
                                '?productId=' + productId +
                                '&isSku=' + isSku +
                                '&attributeVersionId=' + attributeVersionId,
                            title: i18n.getKey('产品生产基地配置') + '(产品:' + productId + ')',
                            refresh: true
                        })
                    }
                },
                btnConfig: {
                    text: i18n.getKey('清除缓存'),
                    iconCls: 'icon_clear',
                    width: 120,
                    disabled: false,
                    tooltip: '由于在计算生产基地时会获取上一个缓存中的生产基地计算,当修改产品下生产基地配置后应当清除一遍缓存以做更新!',
                    handler: function (btn) {
                        Ext.Msg.confirm(i18n.getKey('提示'), i18n.getKey('是否清除产品生产基地缓存!'), function (selector) {
                            if (selector === 'yes') {
                                controller.clearGlobalCacheQuery(productId);
                            }
                        })
                    }
                }
            },
            gridCfg: {
                store: store,
                editActionHandler: function (grid, rowIndex, colIndex) {
                    var m = me.grid.getStore().getAt(rowIndex),
                        id = m.get(m.idProperty);
                    JSOpen({
                        id: 'gridmanufactureproductionconfig',
                        url: path + 'partials/manufactureproductionconfig/gridmanufactureproductionconfig.html' +
                            '?id=' + id +
                            '&productId=' + productId +
                            '&isSku=' + isSku +
                            '&attributeVersionId=' + attributeVersionId,
                        title: i18n.getKey('产品生产基地配置') + '(产品:' + productId + ')',
                        refresh: true
                    })
                },
                columns: [
                    {
                        text: i18n.getKey('id'),
                        width: 150,
                        dataIndex: '_id',
                        sortable: true
                    },
                    {
                        text: i18n.getKey('执行序号'),
                        width: 200,
                        dataIndex: 'sequence',
                        sortable: true,
                    },
                    {
                        text: i18n.getKey('生产基地'),
                        width: 200,
                        dataIndex: 'location',
                        sortable: true,
                        renderer: function (value, metadata, record) {
                            var locationId = value['_id'],
                                filters = [
                                    {
                                        name: '_id',
                                        type: 'number',
                                        operator: "exactMatch",
                                        value: +locationId
                                    },
                                ],
                                item = controller.getFilteredValues(filters, productLocations)[0];

                            return item ? item['name'] : '';
                        }
                    },
                    {
                        text: i18n.getKey('匹配数量区间'),
                        width: 200,
                        dataIndex: 'qtyRangeMatcher',
                        sortable: true,
                        renderer: function (value, metadata, record) {
                            var {min, max, isLeftClose, isRightClose} = value,
                                range = {
                                    min: min || '',
                                    max: max || '',
                                    rightOpen: !isRightClose,
                                    leftOpen: !isLeftClose,
                                },
                                name = '值',
                                {operation, minValue, maxValue} = controller.getFixedConstraintRangeOperation(range),
                                newValue = minValue || maxValue,
                                operationGather = {
                                    '>': `${name} ${operation} ${newValue}`,
                                    '<': `${name} ${operation} ${newValue}`,
                                    '>=': `${name} ${operation} ${newValue}`,
                                    '<=': `${name} ${operation} ${newValue}`,
                                    '(min,max)': `${minValue} < ${name} > ${maxValue}`,
                                    '[min,max)': `${minValue} <= ${name} > ${maxValue}`,
                                    '[min,max]': `${minValue} <= ${name} >= ${maxValue}`,
                                    '(min,max]': `${minValue} < ${name} >= ${maxValue}`,
                                },
                                result = operationGather[operation];

                            return result;
                        }
                    },
                    {
                        text: i18n.getKey('匹配地址'),
                        width: 200,
                        dataIndex: 'addressMatch',
                        sortable: true,
                        flex: 1,
                        renderer: function (value, metadata, record) {
                            return value['countryCode'];
                        }
                    },
                ]
            },
            filterCfg: {
                items: [
                    {
                        xtype: 'numberfield',
                        name: '_id',
                        itemId: '_id',
                        hideTrigger: true,
                        isLike: false,
                        fieldLabel: i18n.getKey('id'),
                    },
                    {
                        xtype: 'hiddenfield',
                        name: 'productId',
                        itemId: 'productId',
                        hideTrigger: true,
                        isLike: false,
                        fieldLabel: i18n.getKey('productId'),
                        listeners: {
                            afterrender: function (comp) {
                                productId && comp.setValue(productId);
                            }
                        }
                    },
                    {
                        xtype: 'numberfield',
                        name: 'versionedProductAttributeId',
                        itemId: 'versionedProductAttributeId',
                        hideTrigger: true,
                        isLike: false,
                        hidden: true,
                        fieldLabel: i18n.getKey('attributeVersionId'),
                        value: attributeVersionId,
                    },
                ]
            }
        }
        me.callParent();
    },
    constructor: function (config) {
        var me = this;
        me.initConfig(config);
        me.callParent([config]);
    },
})