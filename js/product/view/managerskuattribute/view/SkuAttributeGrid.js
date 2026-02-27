Ext.Loader.syncRequire([
    'CGP.product.model.Product',
    'CGP.product.view.managerskuattribute.view.SelectNoSkuAttributeGrid'
])

Ext.define('CGP.product.view.managerskuattribute.view.SkuAttributeGrid', {
    extend: 'Ext.grid.Panel',
    title: i18n.getKey('configurable') + i18n.getKey('attribute'),
    tbar: [],
    columns: [],
    isSpecialSku: null,
    productId: null,
    constructor: function (config) {
        var me = this,
            id = config.aimUrlId,
            isSku = config.isSku,
            controller = config.controller,
            profileController = Ext.create('CGP.product.view.productattributeprofile.controller.Controller'),
            tab = config.tab || me.ownerCt,
            isProductSku = config.isProductSku,
            buttonText = isProductSku ? '添加非Sku属性' : '添加Sku属性';

        me.features = [
            {
                ftype: 'grouping',
                groupHeaderTpl: [
                    i18n.getKey('attributeType') + '：',
                    '<span style="color:red;">{name:this.isSku}</span>',
                    ' ',
                    {
                        isSku: function (name) {
                            if (name === true) {
                                return 'Sku属性'
                            } else {
                                return '非Sku属性'
                            }
                        }
                    }
                ],
                renderer: function (value, metadata, record) {
                    let readOnly = record.get('readOnly');
                    // 自定义次级分组的渲染
                    return `readOnly: ${readOnly} - ${value}`;
                }
            }
        ];
        config.versionedAttributeId = JSGetQueryString('attributeVersionId');
        var basicColumns = [
                {
                    xtype: 'rownumberer',
                    autoSizeColumn: false,
                    itemId: 'rownumberer',
                    width: 45,
                    resizable: true,
                    menuDisabled: true,
                    tdCls: 'vertical-middle'
                },
                {
                    xtype: 'actioncolumn',
                    width: 50,
                    tdCls: 'vertical-middle',
                    items: [
                        {
                            iconCls: 'icon_edit icon_margin',
                            tooltip: i18n.getKey('update'),
                            handler: function (view, rowIndex, colIndex, a, b, record) {
                                controller.modifySkuAttribute(record.get('displayName'), 'meta', record, rowIndex, isSku, id, me);
                            }
                        },
                        {
                            iconCls: 'icon_remove icon_margin',
                            tooltip: 'Remove',
                            isDisabled: false,
                            handler: function (view, colIndex, rowIndex, item, e, record, row) {
                                const attributeChangeController = Ext.create('CGP.attributechange.controller.Controller');
                                Ext.Msg.confirm('提示', '确定删除么', function (btn, text) {
                                    if (btn === 'yes') {
                                        const data = {
                                            displayName: record.get('displayName'),
                                            attributeId: record.get('attributeId'),
                                            productId: me.productId,
                                            versionedAttributeId: config.versionedAttributeId
                                        };

                                        if (config.versionedAttributeId) {
                                            attributeChangeController.createInfluencePrompt(data, function () {
                                                // 处理文本值并且关闭...
                                                controller.removeSkuAttribute(record.get('attribute').id, id, record.get('inputType'), record.get('id'), me);
                                            })
                                        } else {
                                            controller.removeSkuAttribute(record.get('attribute').id, id, record.get('inputType'), record.get('id'), me);
                                        }
                                    }
                                });
                            }
                        }
                    ]
                },
                {
                    text: i18n.getKey('operation'),
                    sortable: false,
                    width: 105,
                    hidden: config.isSpecialSku,
                    autoSizeColumn: false,
                    xtype: 'componentcolumn',
                    tdCls: 'vertical-middle',
                    renderer: function (value, metaData, record, rowIndex, colIndex, data, gridView) {
                        var grid = gridView.ownerCt;
                        return {
                            xtype: 'toolbar',
                            hidden: !isSku,
                            layout: 'column',
                            style: 'padding:0',
                            items: [
                                {
                                    text: i18n.getKey('options'),
                                    width: '100%',
                                    flex: 1,
                                    menu: {
                                        xtype: 'menu',
                                        items: [
                                            {
                                                text: i18n.getKey('manager') + i18n.getKey('attributeConstraint'),
                                                handler: function () {
                                                    var skuAttributeId = record.getId();
                                                    var store = Ext.create('CGP.product.view.managerskuattribute.store.SkuAttributeConstraint', {
                                                        skuAttributeId: skuAttributeId
                                                    });
                                                    //输入类型
                                                    var inputType = record.get('attribute').inputType;
                                                    controller.managerSkuAttriConstraint(tab, skuAttributeId, id, store, inputType);
                                                }
                                            },
                                            {
                                                text: i18n.getKey('manager') + i18n.getKey('attributeConstraint') + 'V2',
                                                handler: function () {
                                                    var skuAttributeId = record.getId();
                                                    var inputType = record.get('attribute').inputType;
                                                    controller.managerSkuAttriConstraintV2(tab, skuAttributeId, id, grid.store, inputType, record);
                                                }
                                            },
                                            {
                                                text: i18n.getKey('manager') + i18n.getKey('SkuAttributeProperty'),
                                                handler: function () {
                                                    var skuAttributeId = record.getId();
                                                    var inputType = record.get('attribute').inputType;
                                                    var productId = me.productId;
                                                    var isLock = JSCheckProductIsLock(productId);
                                                    var manageSkuAttributePropertyWindow = Ext.create('CGP.product.view.managerskuattribute.view.ManageSkuAttributePropertyWindow', {
                                                        skuAttributeId: skuAttributeId,
                                                        inputType: inputType,
                                                        isLock: isLock,
                                                        skuAttribute: record.getData()
                                                    });
                                                    manageSkuAttributePropertyWindow.show();
                                                }
                                            }

                                        ]
                                    }
                                }
                            ]
                        };
                    }
                },
                {
                    dataIndex: 'id',
                    tdCls: 'vertical-middle',
                    width: 80,
                    text: i18n.getKey('id')
                },
                {
                    dataIndex: 'attribute',
                    width: 80,
                    tdCls: 'vertical-middle',
                    xtype: "componentcolumn",
                    text: i18n.getKey('attributeId'),
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + i18n.getKey('check') + i18n.getKey('attribute') + '"';
                        if (value) {
                            return {
                                xtype: 'displayfield',
                                value: '<a href="#")>' + value.id + '</a>',
                                listeners: {
                                    render: function (display) {
                                        display.getEl().on("click", function () {
                                            JSOpen({
                                                id: 'attributepage',
                                                url: path + 'partials/attribute/attribute.html?attributeId=' + value.id,
                                                title: i18n.getKey('attribute'),
                                                refresh: true
                                            });
                                        });
                                    }
                                }
                            };
                        } else {
                            return {
                                xtype: 'displayfield',
                                value: '<a href="#")>' + '' + '</a>'
                            };
                        }


                    }
                },
                {
                    xtype: 'auto_bread_word_column',
                    dataIndex: 'code',
                    width: 150,
                    text: i18n.getKey('skuCode')
                },
                {
                    xtype: 'auto_bread_word_column',
                    text: i18n.getKey('displayName'),
                    dataIndex: 'displayName',
                    renderer: function (value, metadata) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    text: i18n.getKey('defaultValue'),
                    dataIndex: 'defaultValue',
                    renderer: function (value, metadata, record) {
                        var returnStr = '';
                        var selectType = record.get('attribute').selectType;
                        if (selectType == 'MULTI' || selectType == 'SINGLE') {
                            var options = null;
                            var optionIds = value.split(',');
                            options = record.get('attribute').options;
                            var displayName = [];
                            Ext.Array.each(options, function (data) {
                                for (var i = 0; i < optionIds.length; i++) {
                                    if (data.id + '' == optionIds[i]) {
                                        displayName.push(data.name);
                                    }
                                }
                            })
                            if (record.get('attribute').inputType == 'Color') {//现在inputType没得配置
                                var color = [];
                                Ext.Array.each(displayName, function (c) {
                                    color.push(c.split(':')[0] + '<a class=colorpick style="background-color:' + c.split(':')[0] + '"></a>');
                                })
                                displayName = color;
                            }
                            returnStr = displayName.join(',');

                        } else {
                            returnStr = value;
                        }
                        //是颜色option 展示颜色块
                        return returnStr;
                    }
                },
                {
                    text: i18n.getKey('readOnly'),
                    dataIndex: 'readOnly',
                    renderer: function (value, metaData, record) {
                        metaData.tdAttr = 'data-qtip="跳转至_属性映射"';
                        metaData.style = `color:${value ? 'green' : 'red'};`;
                        return value;
                    }
                },
                {
                    text: i18n.getKey('required'),
                    dataIndex: 'required',
                    renderer: function (value, metaData, record) {
                        metaData.tdAttr = 'data-qtip="跳转至_属性映射"';
                        metaData.style = `color:${value ? 'green' : 'red'};`;
                        return value;
                    }

                },
                {
                    text: i18n.getKey('enable'),
                    dataIndex: 'enable',
                    renderer: function (value, metaData, record) {
                        metaData.tdAttr = 'data-qtip="跳转至_属性映射"';
                        metaData.style = `color:${value ? 'green' : 'red'};`;
                        return value;
                    }

                },
                {
                    text: i18n.getKey('hidden'),
                    dataIndex: 'hidden',
                    renderer: function (value, metaData, record) {
                        metaData.tdAttr = 'data-qtip="跳转至_属性映射"';
                        metaData.style = `color:${value ? 'green' : 'red'};`;
                        return value;
                    }
                },
                {
                    dataIndex: 'valueType',
                    text: i18n.getKey('attribute') + i18n.getKey('valueType'),
                    renderer: function (value, metadata, record) {
                        if (isSku) {
                            return record.get('attribute').valueType;
                        } else {
                            return value;
                        }
                    }
                },
                {
                    dataIndex: 'selectType',
                    tdCls: 'vertical-middle',
                    text: i18n.getKey('selectType'),
                    renderer: function (value, metadata, record) {
                        if (isSku) {
                            var selectType = record.get('attribute').selectType;
                            metadata.style = `color:${selectType == 'NON' ? 'green' : 'orange'};`;
                            var str = '';
                            if (selectType == 'NON') {
                                str = '输入型';
                            } else if (selectType == 'MULTI') {
                                str = '多选型';
                            } else {
                                str = '单选型';
                            }
                            return str;
                        } else {
                            return value;
                        }
                    }
                },
                {
                    text: i18n.getKey('options'),
                    dataIndex: 'options',
                    tdCls: 'vertical-middle',
                    itemId: 'options',
                    minWidth: 300,
                    flex: 1,
                    renderer: function (value, metadata, record) {
                        //优先拿Sku属性规定的选项列表，没有配置再拿属性的选项列表
                        value = record.get('attributeOptions') || record.get('attribute').options;
                        var v = [];
                        for (var i = 0; i < value.length; i++) {
                            var data = value[i];
                            if ((i + 1) % 3 == 0) {
                                v.push(data.displayValue + '<br>');
                            } else {
                                v.push(data.displayValue);
                            }
                        }
                        if (record.get('attribute').inputType == 'Color') {//颜色类型
                            var color = [];
                            for (var i = 0; i < v.length; i++) {
                                var c = v[i];
                                color.push(c.split(':')[0] + '<a class=colorpick style="background-color:' + c.split(':')[0] + '"></a>');
                            }
                            v = color;
                        }
                        v = v.join(',');
                        return v;
                    }
                },
            ],
            basicTbar = [
                {
                    id: 'addbutton',
                    xtype: 'button',
                    text: buttonText,
                    iconCls: 'icon_create',
                    handler: function () {
                        controller.addProductAttribute(me, true);
                    },
                },
                {
                    xtype: 'button',
                    text: '添加非Sku属性',
                    iconCls: 'icon_create',
                    hidden: isProductSku,
                    handler: function () {
                        controller.addProductAttribute(me, false);
                    },
                    id: 'addnoskuattribute'
                },
                {
                    iconCls: 'icon_create',
                    text: i18n.getKey('create') + i18n.getKey('default') + i18n.getKey('profile'),
                    handler: function () {
                        profileController.createDefaultProfile(me.productId, me.tab);
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('refresh'),
                    iconCls: 'icon_reset',
                    handler: function (button) {
                        var store = button.ownerCt.ownerCt.getStore();
                        store.load();
                    },
                    id: 'refreshbutton'
                },
                {
                    xtype: 'fieldcontainer',
                    layout: 'hbox',
                    width: 120,
                    hidden: !config.versionedAttributeId,
                    items: [
                        {
                            xtype: 'button',
                            text: i18n.getKey('调试任务'),
                            iconCls: 'icon_grid',
                            width: 80,
                            ui: 'default-toolbar-small',
                            handler: function () {
                                const {productId, versionedAttributeId} = config;
                                console.log(config);
                                JSOpen({
                                    id: 'change_list',
                                    url: path + 'partials/attributechange/changeList.html' +
                                        `?productId=${productId}` +
                                        `&versionedAttributeId=${versionedAttributeId}`,
                                    title: i18n.getKey(`变更操作列表(${id})`),
                                    refresh: true
                                });
                            }
                        },
                        {
                            xtype: 'button',
                            iconCls: 'icon_help',
                            componentCls: 'btnOnlyIcon',
                            tooltip: '记录所有对属性的编辑与影响'
                        },
                    ]
                },
                {
                    xtype: 'button',
                    iconCls: 'icon_switch',
                    text: i18n.getKey('切换Profile属性管理视角'),
                    handler: function () {
                        var id = JSGetQueryString('id'),
                            isSku = JSGetQueryString('isSku'),
                            productId = JSGetQueryString('productId'),
                            isSpecialSku = JSGetQueryString('isSpecialSku'),
                            schemaVersion = JSGetQueryString('schemaVersion'),
                            newId = config.versionedAttributeId ? productId : id;

                        JSOpen({
                            id: 'managerskuattribute',
                            url: path + "partials/product/profileView.html" +
                                "?id=" + id +
                                "&productId=" + newId +
                                "&versionedAttributeId=" + config.versionedAttributeId +
                                "&isSku=" + isSku +
                                "&schemaVersion=" + schemaVersion +
                                "&isSpecialSku=" + isSpecialSku,
                            title: i18n.getKey('Profile属性管理视角'),
                            refresh: true
                        })
                    }
                }
            ]
        me.columns = Ext.Array.merge(me.columns, basicColumns);
        me.tbar = Ext.Array.merge(me.tbar, basicTbar);
        me.store = Ext.create('CGP.product.view.managerskuattribute.store.SkuAttributeGridStore', {
            aimUrlId: config.aimUrlId,
        });
        me.callParent(arguments);
    },
    initComponent: function () {
        var me = this;
        me.callParent(arguments);
        me.on('afterrender', function () {
            var page = this;
            var productId = me.productId;
            var isLock = JSCheckProductIsLock(productId);
            if (isLock) {
                JSLockConfig(page);
            }
        });
    }
})
