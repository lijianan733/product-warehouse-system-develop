/**
 * @Description:
 * @author nan
 * @date 2026/02/04
 */
Ext.Loader.syncRequire([
    'CGP.common.field.ProductGridCombo',
    'CGP.productattributeversion.view.AttributeVersionGridCombo'
]);
Ext.onReady(function () {
    var controller = Ext.create('CGP.product_price_merge.controller.Controller');
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('产品计价映射'),
        block: 'product_price_merge',
        editPage: 'edit.html',
        tbarCfg: {
            btnHelp: {
                handler: function () {
                    var str = '说明1 可以为产品生成的MD5码指定一个前缀,用于处理SKU属性列表一样，但是不为同一产品的情况<br>';
                    JSShowConfigHelp(str);
                }
            },
        },
        gridCfg: {
            store: Ext.create("CGP.product_price_merge.store.ProductPriceMergeStore"),
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    width: 120,
                },
                {
                    xtype: 'auto_bread_word_column',
                    text: i18n.getKey('description'),
                    dataIndex: 'description',
                    width: 200
                },
                {
                    xtype: 'atagcolumn',
                    text: i18n.getKey('目标产品'),
                    dataIndex: 'targetProduct',
                    width: 250,
                    getDisplayName: function (value, metaData, record) {
                        return JSCreateHTMLTable([
                            {
                                title: '编号',
                                value: `<a class="atag_display">${value.id}</a>`
                            },
                            {
                                title: '型号',
                                value: value.model
                            },
                            {
                                title: '产品名称',
                                value: value.name
                            }
                        ]);
                    },
                    clickHandler: function (value, metaData, record) {
                        JSOpen({
                            id: 'productpage',
                            url: path + 'partials/product/product.html?id=' + value.id,
                            title: i18n.getKey('product'),
                            refresh: true
                        });
                    }
                },
                {
                    xtype: 'atagcolumn',
                    text: i18n.getKey('目标属性版本'),
                    dataIndex: 'targetVersion',
                    width: 200,
                    getDisplayName: function (value, metaData, record) {
                        //'DRAFT', 'TEST', 'RELEASE'
                        var statusStr = '';
                        if (value.status == 'DRAFT') {
                            statusStr = '<font color="orange" style="font-weight: bold">草稿</font>';
                        } else if (value.status == 'TEST') {
                            statusStr = '<value.status color="red" style="font-weight: bold">测试</value.status>';
                        } else if (value.status == 'RELEASE') {
                            statusStr = '<font color="green" style="font-weight: bold">上线</font>';
                        }
                        return JSCreateHTMLTable([
                            {
                                title: '编号',
                                value: `<a class="atag_display">${value._id}</a>`
                            },
                            {
                                title: '状态',
                                value: statusStr
                            },
                            {
                                title: '备注',
                                value: value.remark
                            }
                        ]);
                    },
                    clickHandler: function (value, metaData, record) {
                        JSOpen({
                            id: 'manageAttributeVersion',
                            url: path + `partials/productattributeversion/main.html?productId=${value.product.id}&_id=${value._id}`,
                            title: i18n.getKey('属性版本'),
                            refresh: true
                        });
                    }
                },
                {
                    xtype: 'atagcolumn',
                    text: i18n.getKey('源产品'),
                    dataIndex: 'sourceProduct',
                    width: 250,
                    getDisplayName: function (value, metaData, record) {
                        return JSCreateHTMLTable([
                            {
                                title: '编号',
                                value: `<a class="atag_display">${value.id}</a>`
                            },
                            {
                                title: '型号',
                                value: value.model
                            },
                            {
                                title: '产品名称',
                                value: value.name
                            }
                        ]);
                    },
                    clickHandler: function (value, metaData, record) {
                        JSOpen({
                            id: 'productpage',
                            url: path + 'partials/product/product.html?id=' + value.id,
                            title: i18n.getKey('product'),
                            refresh: true
                        });
                    }
                },
                {
                    xtype: 'atagcolumn',
                    text: i18n.getKey('源属性版本'),
                    dataIndex: 'sourceVersion',
                    flex: 1,
                    minWidth: 200,
                    getDisplayName: function (value, metaData, record) {
                        //'DRAFT', 'TEST', 'RELEASE'
                        var statusStr = '';
                        if (value.status == 'DRAFT') {
                            statusStr = '<font color="orange" style="font-weight: bold">草稿</font>';
                        } else if (value.status == 'TEST') {
                            statusStr = '<value.status color="red" style="font-weight: bold">测试</value.status>';
                        } else if (value.status == 'RELEASE') {
                            statusStr = '<font color="green" style="font-weight: bold">上线</font>';
                        }
                        return JSCreateHTMLTable([
                            {
                                title: '编号',
                                value: `<a class="atag_display">${value._id}</a>`
                            },
                            {
                                title: '状态',
                                value: statusStr
                            },
                            {
                                title: '备注',
                                value: value.remark
                            }
                        ]);
                    },
                    clickHandler: function (value, metaData, record) {
                        JSOpen({
                            id: 'manageAttributeVersion',
                            url: path + `partials/productattributeversion/main.html?productId=${value.product.id}&_id=${value._id}`,
                            title: i18n.getKey('属性版本'),
                            refresh: true
                        });
                    }
                },
            ]
        },
        filterCfg: {
            items: [
                {
                    xtype: 'textfield',
                    name: '_id',
                    hideTrigger: true,
                    isLike: false,
                    allowDecimals: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                }, {
                    xtype: 'textfield',
                    name: 'description',
                    fieldLabel: i18n.getKey('description'),
                    itemId: 'description'
                },
                {
                    xtype: 'productgridcombo',
                    name: 'targetProduct.id',
                    fieldLabel: i18n.getKey('目标产品'),
                    itemId: 'targetProduct'
                },

                {
                    xtype: 'attribute_version_gridcombo',
                    productId: '',
                    allowBlank: true,
                    haveReset: true,
                    multiSelect: false,
                    flex: 1,
                    itemId:'targetVersion',
                    fieldLabel: i18n.getKey('目标属性版本'),
                    valueType: 'idReference',//recordData,idReference,id为可选的值类型
                    onTrigger2Click: function () {
                        var me = this;
                        var targetProduct = me.ownerCt.getComponent('targetProduct');
                        var targetProductId = targetProduct.diyGetValue();
                        me.productId = targetProductId;
                        if (targetProductId) {
                            me.setFilterValue('product._id', targetProductId);
                            me.onTriggerClick();
                        } else {
                            Ext.Msg.alert('提示', '请先选择目标产品');
                        }
                    },
                    onTriggerClick: function () {
                        var me = this;
                        var targetProduct = me.ownerCt.getComponent('targetProduct');
                        var targetProductId = targetProduct.diyGetValue();
                        me.productId = targetProductId;
                        if (targetProductId) {
                            me.setFilterValue('product._id', targetProductId);
                            if (!me.readOnly && !me.disabled) {
                                if (me.isExpanded) {
                                    me.collapse();
                                } else {
                                    me.onFocus({});
                                    if (me.triggerAction === 'all') {
                                        me.doQuery(me.allQuery, true);
                                    } else {
                                        me.doQuery(me.getRawValue());
                                    }
                                }
                                me.inputEl.focus();
                            }
                        } else {
                            Ext.Msg.alert('提示', '请先选择目标产品');
                        }
                    },
                },
                {
                    xtype: 'productgridcombo',
                    name: 'sourceProduct.id',
                    fieldLabel: i18n.getKey('源产品'),
                    itemId: 'sourceProduct'
                },
                {
                    xtype: 'attribute_version_gridcombo',
                    productId: '',
                    allowBlank: true,
                    haveReset: true,
                    multiSelect: false,
                    flex: 1,
                    itemId:'sourceVersion',
                    fieldLabel: i18n.getKey('源属性版本'),
                    valueType: 'idReference',//recordData,idReference,id为可选的值类型
                    onTrigger2Click: function () {
                        var me = this;
                        var sourceProduct = me.ownerCt.getComponent('sourceProduct');
                        var sourceProductId = sourceProduct.diyGetValue();
                        me.productId = sourceProductId;
                        if (sourceProductId) {
                            me.setFilterValue('product._id', sourceProductId);
                            me.onTriggerClick();
                        } else {
                            Ext.Msg.alert('提示', '请先选择目标产品');
                        }
                    },
                    onTriggerClick: function () {
                        var me = this;
                        var sourceProduct = me.ownerCt.getComponent('sourceProduct');
                        var sourceProductId = sourceProduct.diyGetValue();
                        me.productId = sourceProductId;
                        if (sourceProductId) {
                            me.setFilterValue('product._id', sourceProductId);
                            if (!me.readOnly && !me.disabled) {
                                if (me.isExpanded) {
                                    me.collapse();
                                } else {
                                    me.onFocus({});
                                    if (me.triggerAction === 'all') {
                                        me.doQuery(me.allQuery, true);
                                    } else {
                                        me.doQuery(me.getRawValue());
                                    }
                                }
                                me.inputEl.focus();
                            }
                        } else {
                            Ext.Msg.alert('提示', '请先选择目标产品');
                        }
                    },
                }
            ]
        }
    });
});
