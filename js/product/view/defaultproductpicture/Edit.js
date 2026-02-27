/**
 * @Description:
 * @author nan
 * @date 2025/3/28
 */
Ext.Loader.syncRequire([
    'CGP.common.conditionv2.view.ConditionFieldContainer',
    'CGP.product.view.managerskuattribute.model.SkuAttributeGridModel'
])
Ext.onReady(function () {
    var productId = JSGetQueryString('productId');
    var attributeVersionId = JSGetQueryString('attributeVersionId');
    var allContextData = JSBuildProductContentData(productId, null);
    var controller = Ext.create('CGP.product.view.defaultproductpicture.controller.Controller');
    var media = controller.getMediaInfo(productId);
    var gridLocalStoreData = [];
    allContextData.map(function (item) {
        if (item.keyType == 'skuId' && item.isSku == true) {
            item = Ext.clone(item);
            gridLocalStoreData.push({
                id: item.attributeInfo.id,
                code: item.code,
                displayName: item.displayName,
                valueType: item.valueType,
                selectType: item.selectType,
                attributeOptions: item.attrOptions
            });
        }
    });
    var contentAttributeStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
        proxy: {
            type: 'memory',
            reader: {
                type: 'json',
                idProperty: 'key'//一般不要用key,处理没指定时，会自动加上id字段,可以写别的
            },
        },
        data: []
    });
    var gridLocalStore = Ext.create('Ext.data.Store', {
        model: 'CGP.product.view.managerskuattribute.model.SkuAttributeGridModel',
        proxy: {
            type: 'memory',
            reader: {
                type: 'json',
                idProperty: 'id'//一般不要用key,处理没指定时，会自动加上id字段,可以写别的
            },
        },
        data: [],
        listeners: {
            datachanged: function () {
                var store = this;
                console.log(arguments);
                var skuIds = [];
                store.data.each(function (item) {
                    skuIds.push(item.raw.id);
                });
                var arr = allContextData.filter(function (item) {
                    if (Ext.Array.contains(skuIds, item.attributeInfo.id)) {
                        return true;
                    } else {
                        return false;
                    }
                });
                contentAttributeStore.proxy.data = arr;
                contentAttributeStore.load();
            }
        }
    });
    var conditionProductMediaItemsStore = Ext.create('Ext.data.Store', {
        fields: ['condition', 'conditionDTO', 'productMedia'],
        data: media.map(function (item) {
            return {
                condition: null,
                conditionDTO: null,
                productMedia: item
            }
        })
    });
    var defaultMedia = null;
    media.map(function (item) {
        if (item.sortOrder == 0) {
            defaultMedia = item;
        }
    });
    var columns = [
        {
            dataIndex: 'id',
            text: i18n.getKey('id')
        },
        {
            xtype: 'auto_bread_word_column',
            dataIndex: 'code',
            width: 250,
            text: i18n.getKey('skuCode')
        },
        {
            xtype: 'auto_bread_word_column',
            text: i18n.getKey('displayName'),
            dataIndex: 'displayName',
            width: 250,
            renderer: function (value, metadata) {
                return value;
            }
        },
        {
            dataIndex: 'valueType',
            text: i18n.getKey('attribute') + i18n.getKey('valueType'),
            renderer: function (value, metadata, record) {
                return record?.raw?.valueType || record.raw.attribute.valueType;
            }
        },
        {
            dataIndex: 'selectType',
            text: i18n.getKey('selectType'),
            renderer: function (value, metadata, record) {
                var selectType = value || record?.raw?.attribute?.selectType;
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
            }
        },
        {
            text: i18n.getKey('options'),
            dataIndex: 'attributeOptions',
            flex: 1,
            renderer: function (value, metadata, record) {
                //优先拿Sku属性规定的选项列表，没有配置再拿属性的选项列表
                value = value || record?.raw?.attributeOptions || record?.raw?.attribute?.options;
                var v = [];
                for (var i = 0; i < value.length; i++) {
                    var data = value[i];
                    if ((i + 1) % 3 == 0) {
                        v.push(data.displayValue + '<br>');
                    } else {
                        v.push(data.displayValue);
                    }
                }
                v = v.join(',');
                return v;
            }
        }
    ];
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit',
        items: [
            {
                xtype: 'errorstrickform',
                defaults: {
                    margin: '5 25'
                },
                layout: 'vbox',
                useForEach: true,
                diyGetValue: function () {
                    var form = this;
                    var data = form.getValue();
                    data.dataAttributeCodes = [];
                    data.dataAttributes.map(function (item) {
                        data.dataAttributeCodes.push(item.code);
                    });
                    delete data.dataAttributes;
                    return data;
                },
                diySetValue: function () {
                    var me = this;
                    var config = controller.getProductDefaultMediaConfig(productId, attributeVersionId);
                    if (config) {
                        me.setValue(config);
                    }
                },
                tbar: {
                    xtype: 'uxedittoolbar',
                    defaults: {
                        disabled: true,
                    },
                    btnSave: {
                        xtype: 'button',
                        iconCls: 'icon_save',
                        disabled: false,
                        text: i18n.getKey('submit'),
                        handler: function (btn) {
                            var form = btn.ownerCt.ownerCt;
                            if (form.isValid()) {
                                var data = form.diyGetValue();
                                var url = adminPath + 'api/product-image-config';
                                var method = 'POST';
                                if (data._id) {
                                    method = 'PUT';
                                    url = adminPath + 'api/product-image-config/' + data._id;
                                }
                                JSAjaxRequest(url, method, true, data, null, function (require, success, response) {
                                    if (success) {
                                        var responseText = Ext.JSON.decode(response.responseText);
                                        if (responseText.success) {
                                            form.diySetValue(responseText.data);
                                            var topEditTab = top.Ext.getCmp('tabs').getComponent('defaultproductpicture_edit');
                                            topEditTab.setTitle(i18n.getKey('产品媒体图选定策略') + '(产品：' + productId + ')');
                                        }
                                    }
                                }, true);
                            }
                        },
                    },
                    btnCreate: {
                        hidden: true,
                    },
                    btnCopy: {
                        hidden: true,
                    },
                    btnReset: {
                        hidden: true,
                    },
                    btnGrid: {
                        hidden: true,
                    },
                    btnConfig: {
                        iconCls: 'icon_test',
                        text: '测试',
                        handler: function () {
                            var me = this;
                            var form = me.ownerCt.ownerCt;
                            var data = form.diyGetValue();
                            if (data._id) {
                                Ext.Msg.confirm('提示', '必须确保数据已经保存<br>是否进行测试?', function (selector) {
                                    if (selector == 'yes') {
                                        controller.testConfig(data)
                                    }
                                });
                            } else {
                                Ext.Msg.alert('提示', '请先保存数据，再进行测试');
                            }
                        }
                    }
                },
                items: [
                    {
                        xtype: 'hiddenfield',
                        name: '_id',
                        itemId: '_id',
                        value: JSGetQueryString('_id'),
                    },
                    {
                        xtype: 'hiddenfield',
                        name: 'productId',
                        itemId: 'productId',
                        value: JSGetQueryString('productId'),

                    },
                    {
                        xtype: 'hiddenfield',
                        name: 'versionedAttributeId',
                        itemId: 'versionedAttributeId',
                        value: JSGetQueryString('attributeVersionId')
                    },
                    {
                        xtype: 'hiddenfield',
                        name: 'clazz',
                        itemId: 'clazz',
                        value: 'com.qpp.cgp.domain.ProductImageConfig'
                    },
                    {
                        xtype: 'uxfieldcontainer',
                        width: 450,
                        labelAlign: 'left',
                        fieldLabel: '产品默认媒体图(无策略匹配时)',
                        tipInfo: '媒体图选定策略没有筛选出媒体图时,该图片作为默认媒体图;即选定策略的结果优先级高于产品默认媒体图',
                        diySetValue: function () {

                        },
                        diyGetValue: function () {

                        },
                        items: [
                            {
                                xtype: 'imagedisplayfield',
                                autoEl: 'div',
                                maxHeight: 150,
                                width: 150,
                                src: defaultMedia ? imageServer + defaultMedia.name : null,
                                hidden: defaultMedia ? false : true,
                                style: 'cursor: pointer',
                                title: i18n.getKey('预览图'),
                                diySetValue: function () {

                                },
                                diyGetValue: function () {

                                },
                            },
                            {
                                xtypr: 'displayField',
                                hidden: defaultMedia ? true : false,
                                value: '<font color="red" style="font-weight: bold">无默认媒体图</font>'
                            }
                        ]
                    },
                    {
                        xtype: 'splitbar',
                        title: '<font color="green" style="font-weight: bold">关联属性</font>',
                        width: "100%"
                    },
                    {
                        xtype: 'gridfieldwithcrudv2',
                        itemId: 'dataAttributes',
                        name: 'dataAttributes',
                        hideLabel: true,
                        minHeight: 100,
                        maxHeight: 450,
                        width: 1220,
                        actionEditHidden: true,
                        tipInfo: '该项配置指定了图片选定策略表达式中能使用的产品属性列表,需要注意删除属性时,对表达式的影响',
                        gridConfig: {
                            deleteHandler: function (view, rowIndex, colIndex) {
                                Ext.Msg.confirm('提示', '是否确定删除？', function (selector) {
                                    if (selector == 'yes') {
                                        var store = view.getStore();
                                        store.removeAt(rowIndex);
                                        if (store.proxy.data) {//处理本地数据
                                            store.proxy.data.splice(rowIndex, 1);
                                        }
                                        store.load();
                                    }
                                });
                            },
                            addHandler: function (btn) {
                                var grid = btn.ownerCt.ownerCt;
                                var ids = grid.store.data.keys;
                                var newArr = gridLocalStoreData.filter(function (item) {
                                    if (Ext.Array.contains(ids, item.id)) {
                                        return false;
                                    } else {
                                        return true;
                                    }
                                });
                                var win = Ext.create('Ext.window.Window', {
                                    title: i18n.getKey('select') + i18n.getKey('要替换的PageContentItemPlaceholder'),
                                    modal: true,
                                    constrain: true,
                                    layout: 'fit',
                                    width: 1200,
                                    height: '65%',
                                    outGrid: grid,
                                    items: [
                                        {
                                            xtype: 'grid',
                                            itemId: 'grid',
                                            selModel: Ext.create("Ext.selection.CheckboxModel", {
                                                checkOnly: false,
                                                injectCheckbox: 0,//checkbox位于哪一列，默认值为0
                                                mode: "simple",//multi,simple,single；默认为多选multi
                                                allowDeselect: true,//如果值true，并且mode值为单选（single）时，可以通过点击checkbox取消对其的选择
                                            }),
                                            store: {
                                                xtype: 'store',
                                                model: 'CGP.common.condition.model.ContentAttributeModel',
                                                proxy: {
                                                    type: 'memory'
                                                },
                                                data: newArr
                                            },
                                            columns: Ext.clone(columns)
                                        }
                                    ],
                                    bbar: [
                                        '->',
                                        {
                                            xtype: 'button',
                                            text: i18n.getKey('confirm'),
                                            iconCls: 'icon_agree',
                                            handler: function (btn) {
                                                var win = btn.ownerCt.ownerCt;
                                                var grid = win.getComponent('grid');
                                                var selection = grid.getSelectionModel().getSelection();
                                                if (selection.length > 0) {
                                                    selection.map(function (item) {
                                                        win.outGrid.store.proxy.data.push(item.raw);
                                                    });
                                                    win.outGrid.store.load();
                                                    win.close();
                                                }
                                            }
                                        },
                                        {
                                            xtype: 'button',
                                            text: i18n.getKey('cancel'),
                                            iconCls: 'icon_cancel',
                                            handler: function (btn) {
                                                btn.ownerCt.ownerCt.close();
                                            }
                                        }
                                    ]
                                });
                                win.show();
                            },
                            store: gridLocalStore,
                            columnDefaults: {
                                resizable: true,
                                menuDisabled: true,
                                autoSizeColumn: false,
                            },
                            columns: columns,
                        },
                    },
                    {
                        xtype: 'splitbar',
                        title: '<font color="green" style="font-weight: bold">媒体图选定策略</font>',
                        width: "100%"
                    },
                    {
                        xtype: 'grid',
                        name: 'conditionProductMediaItems',
                        itemId: 'conditionProductMediaItems',
                        width: 1200,
                        store: conditionProductMediaItemsStore,
                        viewConfig: {
                            markDirty: false//标识修改的字段
                        },
                        columns: [
                            {
                                xtype: 'rownumberer'
                            },
                            {
                                xtype: 'componentcolumn',
                                text: '媒体图',
                                width: 200,
                                dataIndex: 'productMedia',
                                renderer: function (value) {
                                    return {
                                        xtype: 'imagedisplayfield',
                                        src: imageServer + value.name,
                                        autoEl: 'div',
                                        height: 150,
                                        width: 150,
                                        style: 'cursor: pointer',
                                        title: i18n.getKey('媒体图')
                                    }
                                }
                            },
                            {
                                xtype: 'componentcolumn',
                                text: '操作',
                                renderer: function (value, metaData, record) {
                                    return {
                                        xtype: 'button',
                                        iconCls: 'icon_edit',
                                        text: '设置条件',
                                        handler: function () {
                                            var win = Ext.create('Ext.window.Window', Ext.Object.merge({
                                                title: i18n.getKey('condition'),
                                                modal: true,
                                                constrain: true,
                                                layout: 'fit',
                                                items: {
                                                    xtype: 'condition_field_container',
                                                    name: 'condition_field_container',
                                                    itemId: 'condition_field_container',
                                                    height: 450,
                                                    width: 700,
                                                    maximizable: true,
                                                    checkOnly: false,//是否只能查看
                                                    resultClazz: 'ValueExDto',
                                                    simpleConditionGridConfig: {
                                                        maxHeight: 450,
                                                    },
                                                    rawData: record.get('conditionDTO'),
                                                    complexConditionTreeConfig: {
                                                        maxHeight: 450,
                                                    },
                                                    contextStore: contentAttributeStore,
                                                },
                                                bbar: {
                                                    xtype: 'bottomtoolbar',
                                                    saveBtnCfg: {
                                                        handler: function (btn) {
                                                            var win = btn.ownerCt.ownerCt;
                                                            var expressionData = null;
                                                            var condition_field_container = win.getComponent('condition_field_container');
                                                            if (condition_field_container.isValid()) {
                                                                var mainController = Ext.create('CGP.common.conditionv2.controller.MainController', {
                                                                    contextStore: condition_field_container.contextStore
                                                                });
                                                                var conditionDTO = condition_field_container.getValue();
                                                                conditionDTO = conditionDTO;

                                                                var condition = mainController.builderController(conditionDTO).generate();
                                                                if (conditionDTO.clazz == 'com.qpp.cgp.expression.Expression') {
                                                                    condition = condition;
                                                                } else {
                                                                    condition = condition.expression;
                                                                }
                                                                record.set('condition', condition);
                                                                record.set('conditionDTO', conditionDTO);
                                                                console.log(condition, conditionDTO);
                                                                win.close();
                                                            }
                                                        }
                                                    },
                                                }
                                            }, null));
                                            win.show();
                                        }
                                    }
                                }
                            },
                            {
                                xtype: 'auto_bread_word_column',
                                text: '选定条件',
                                flex: 1,
                                dataIndex: 'condition',
                                renderer: function (value, metaData, record) {
                                    if (value) {
                                        var controller = Ext.create('CGP.common.condition.controller.Controller');
                                        var result = controller.splitFunctionBody(value.expression);
                                        return result;
                                    } else {
                                        return '<font color="red" style="font-weight: bold">未设置选定条件</font>'
                                    }
                                }
                            },
                        ],
                        getName: function () {
                            return this.name;
                        },
                        diySetValue: function (data) {
                            var me = this;
                            data.map(function (item) {
                                var mediaId = item.productMedia.id;
                                var aimRecord = null;
                                me.store.data.each(function (record) {
                                    if (record.get('productMedia').id == mediaId) {
                                        aimRecord = record;
                                    }
                                });
                                if (aimRecord) {
                                    aimRecord.raw = item;
                                    aimRecord.set('condition', item.condition);
                                    aimRecord.set('conditionDTO', item.conditionDTO);
                                }
                            });

                        },
                        diyGetValue: function () {
                            var data = [];
                            var me = this;
                            me.store.data.each(function (item) {
                                if (item.getData().conditionDTO) {
                                    data.push(item.getData());
                                }
                            });
                            return data;
                        }
                    },
                ],
                listeners: {
                    afterrender: function () {
                        var me = this;
                        me.diySetValue();
                    }
                }
            }
        ]
    });
});
