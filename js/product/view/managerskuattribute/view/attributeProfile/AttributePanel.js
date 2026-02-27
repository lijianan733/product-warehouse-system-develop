Ext.syncRequire([
    'CGP.product.view.managerskuattribute.controller.Controller',
    'CGP.product.view.managerskuattribute.model.SkuAttributeGridModel',
    'CGP.product.view.managerskuattribute.view.SelectNoSkuAttributeGrid'
]);

Ext.define("CGP.product.view.managerskuattribute.view.attributeProfile.AttributePanel", {
    extend: "Ext.grid.Panel",
    defaults: {
        width: 150
    },
    title: i18n.getKey('profile组内属性'),
    tbar: [],
    columns: [],
    isSku: true,
    selModel: new Ext.selection.CheckboxModel({
        mode: 'SIMPLE'
    }),
    productId: JSGetQueryString('productId'),
    setTriggerFilter: function (key,value) {
      var me = this,
          tools = me.getDockedItems('toolbar[dock="top"]')[0],
          keyComp = tools.getComponent(key);

        keyComp.setValue(value);
        keyComp.onTrigger2Click();
    },
    constructor: function () {
        var me = this,
            id = JSGetQueryString('productId'),
            {isSku, productId, tab, record} = me,
            isSpecialSku = JSGetQueryString('isSpecialSku') === 'true',
            isProductSku = JSGetQueryString('isSku') === 'true',  //是否为sku类型
            schemaVersion = JSGetQueryString('schemaVersion'),
            versionedAttributeId = JSGetQueryString('versionedAttributeId'),
            controller = Ext.create('CGP.product.view.managerskuattribute.controller.Controller'),
            buttonText = isProductSku ? '添加Design属性' : '添加Sku属性';

        controller.id = versionedAttributeId ? id : productId;

        me.store = Ext.create("Ext.data.Store", {
            model: 'CGP.product.view.managerskuattribute.model.SkuAttributeGridModel',
            proxy: 'memory',
            data: [],
            groupField: 'isSku',
        });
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
        me.tbar = [
            {
                id: 'addbutton',
                xtype: 'button',
                text: buttonText,
                iconCls: 'icon_create',
                handler: function () {
                    var filterIds = me.store.proxy.data.map(item => {
                        return item.id;
                    })
                    controller.addProfileProductAttribute(me, versionedAttributeId, filterIds, isSku);
                },
            },
            {
                xtype: 'button',
                text: i18n.getKey('批量删除'),
                iconCls: 'icon_remove',
                handler: function (btn) {
                    var selection = me.getSelectionModel().getSelection(),
                        data = selection.map(function (item) {
                            return item.getData().id;
                        });

                    Ext.Msg.confirm('提示', '是否确定删除选中的属性?', function (btn, text) {
                        if (btn === 'yes') {
                            me.addQueryData([], data);
                        }
                    });
                }
            },
            {
                xtype: 'button',
                text: i18n.getKey('refresh'),
                iconCls: 'icon_reset',
                id: 'refreshbutton',
                handler: function (button) {
                    me.setStoreLoad();
                },
            },
            {
                xtype: 'fieldcontainer',
                layout: 'hbox',
                width: 120,
                hidden: !versionedAttributeId,
                items: [
                    {
                        xtype: 'button',
                        text: i18n.getKey('调试任务'),
                        iconCls: 'icon_grid',
                        width: 80,
                        ui: 'default-toolbar-small',
                        handler: function () {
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
                text: i18n.getKey('切换管理属性视角'),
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
                xtype: 'trigger',
                width: 180,
                name: 'configId',
                itemId: 'configId',
                trigger1Cls: 'x-form-clear-trigger',
                trigger2Cls: 'x-form-search-trigger',
                checkChangeBuffer: 600,//延迟600毫秒
                emptyText: '按Id查询',
                onTrigger1Click: function () {//按钮操作
                    var me = this;
                    me.setValue(null);
                },
                onTrigger2Click: function () {//按钮操作
                    var btn = this,
                        store = me.store,
                        storeData = me.store.proxy.data,
                        value = btn.getValue(),
                        infoTab = me.ownerCt,
                        ids = me.getRecordIds(infoTab.record),
                        filterParams = [
                            {
                                "name": "id",
                                "value": +value,
                                "type": "number",
                                "operator": "exactMatch"
                            },
                        ],
                        filteredData = JSGetFilteredValues(filterParams, storeData),
                        originData = me.getFilterAttributeData(ids);

                    JSSetLoading(true);
                    setTimeout(item => {
                        store.proxy.data = value ? filteredData : originData;
                        store.load();
                        JSSetLoading(false);
                    }, 1000)
                },
            },
            {
                xtype: 'trigger',
                width: 180,
                name: 'code',
                itemId: 'code',
                trigger1Cls: 'x-form-clear-trigger',
                trigger2Cls: 'x-form-search-trigger',
                checkChangeBuffer: 600,//延迟600毫秒
                emptyText: '按code查询',
                onTrigger1Click: function () {//按钮操作
                    var me = this;
                    me.setValue(null);
                },
                onTrigger2Click: function () {//按钮操作
                    var btn = this,
                        store = me.store,
                        storeData = me.store.proxy.data,
                        value = btn.getValue(),
                        infoTab = me.ownerCt,
                        ids = me.getRecordIds(infoTab.record),
                        filterParams = [
                            {
                                "name": "code",
                                "value": value,
                                "type": "string",
                                "operator": "exactMatch"
                            },
                        ],
                        filteredData = JSGetFilteredValues(filterParams, storeData),
                        originData = me.getFilterAttributeData(ids);

                    JSSetLoading(true);
                    setTimeout(item => {
                        store.proxy.data = value ? filteredData : originData;
                        store.load();
                        JSSetLoading(false);
                    }, 1000)
                },
            },
        ];
        me.columns = [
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
                            controller.modifySkuAttribute(record.get('displayName'), 'meta', record, rowIndex, isSku, id, me, true);
                        }
                    },
                    {
                        iconCls: 'icon_remove icon_margin',
                        tooltip: 'Remove',
                        isDisabled: false,
                        handler: function (view, colIndex, rowIndex, item, e, record, row) {
                            var recordId = record.get('id');

                            Ext.Msg.confirm('提示', '是否确定删除?', function (btn, text) {
                                if (btn === 'yes') {
                                    me.addQueryData([], [recordId]);
                                }
                            });
                        }
                    }
                ]
            },
            /*{
                text: i18n.getKey('operation'),
                sortable: false,
                width: 105,
                // hidden: isSpecialSku,
                autoSizeColumn: false,
                xtype: 'componentcolumn',
                tdCls: 'vertical-middle',
                renderer: function (value, metaData, record, rowIndex, colIndex, data, gridView) {
                    var grid = gridView.ownerCt;
                    return {
                        xtype: 'toolbar',
                        // hidden: !isSku,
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
            },*/
            {
                dataIndex: 'id',
                tdCls: 'vertical-middle',
                width: 120,
                text: i18n.getKey('id')
            },
            {
                dataIndex: 'attribute',
                width: 120,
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
                dataIndex: 'code',
                width: 200,
                text: i18n.getKey('skuCode')
            },
            {
                text: i18n.getKey('displayName'),
                dataIndex: 'displayName',
                itemId: 'displayName',
                tdCls: 'vertical-middle',
                width: 160,
                renderer: function (value, metadata) {
                    metadata.tdAttr = 'data-qtip="' + value + '"';
                    return value;
                }
            },
            {
                text: i18n.getKey('defaultValue'),
                dataIndex: 'defaultValue',
                itemId: 'defaultValue',
                tdCls: 'vertical-middle',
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
                itemId: 'readOnly',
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
                        metadata.style = `color:${selectType === 'NON' ? 'green' : 'orange'};`;
                        var str = '';
                        if (selectType === 'NON') {
                            str = '输入型';
                        } else if (selectType === 'MULTI') {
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
                            v.push(data.name + '<br>');
                        } else {
                            v.push(data.name);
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
        ];
        me.callParent(arguments);
        me.content = me;
    },
    initComponent: function () {
        var me = this;
        me.callParent(arguments);
    },
    getPutJsonData: function (queryData, groupsId, addData, removeIds) {
        var {groups} = queryData;

        groups.forEach(item => {
            var {_id} = item;
            if (_id === groupsId) {
                var skuAttributes = [],
                    attributes = [];

                item.attributes = Ext.Array.merge(item.attributes, addData);

                item.attributes.forEach(item => {
                    if (!removeIds.includes(item.id)) {
                        attributes.push(item);
                        skuAttributes.push(item.id);
                    }
                })

                item.attributes = attributes;
                item.skuAttributes = skuAttributes;
            }
        })

        return queryData;
    },
    getProfileData: function (profileId) {
        var url = adminPath + 'api/attributeProfile/' + profileId,
            controller = Ext.create('CGP.product.view.managerskuattribute.controller.Controller');

        return controller.getQuery(url)
    },
    addQueryData: function (addData, removeIds) {
        var me = this,
            data = me.record.data,
            {profileId, _id} = data,
            url = adminPath + 'api/attributeProfile/' + profileId,
            controller = Ext.create('CGP.product.view.managerskuattribute.controller.Controller'),
            queryData = me.getProfileData(profileId),
            jsonData = me.getPutJsonData(queryData, _id, addData, removeIds),
            isDelete = removeIds.length > 0,
            successMsg = i18n.getKey(isDelete ? '删除成功' : '添加成功');

        controller.asyncEditQuery(url, jsonData, true, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    me.setStoreLoad();
                    Ext.Msg.alert(i18n.getKey('提示'), successMsg, function () {
                        me.setStoreLoad();
                    });
                }
            }
        }, false)
    },
    getValue: function () {
        var me = this;
        var attributesToRtTypes = [];
        me.store.data.items.forEach(function (item) {
            var belongsToParent = item.data.belongsToParent;
            var attributesToRtType = {
                "_id": item.data['_id'],
                "idReference": "RtAttributeDef",
                "clazz": "com.qpp.cgp.domain.bom.attribute.RtAttributeDef"
            };

            if (!belongsToParent) {
                attributesToRtTypes.push({
                    rtAttributeDef: attributesToRtType,
                    sortOrder: item.data.sortOrder,
                    required: item.data.required
                });
            }
        });
        return attributesToRtTypes;
    },
    getRecordIds: function (record) {
        var result = [],
            children = record.data.children;

        children.forEach(item => {
            result.push(item.id);
        })

        return result;
    },
    getFilterAttributeData: function (ids) {
        var result = [],
            productId = JSGetQueryString('productId'),
            versionedAttributeId = JSGetQueryString('versionedAttributeId'),
            controller = Ext.create('CGP.product.view.managerskuattribute.controller.Controller'),
            url = adminPath + `api/products/configurable/${productId}/skuAttributes` +
                '?page=1&start=0&limit=25' +
                '&group=[{"property":"isSku","direction":"ASC"}]' +
                '&sort=[{"property":"isSku","direction":"ASC"}]';

        if (versionedAttributeId) {
            url += `&attributeVersionId=${versionedAttributeId}&filter=${Ext.JSON.encode([{
                "value": versionedAttributeId,
                "type": "number",
                "name": "versionedAttribute._id"
            }])}`
        }

        var data = controller.getQuery(url)

        data.forEach(item => {
            ids.forEach(id => {
                if (item.id === id) {
                    result.push(item)
                }
            })
        })

        return result;
    },
    setStoreLoad: function () {
        var me = this,
            panel = me.ownerCt.ownerCt,
            treePanel = panel.getComponent('rtTypeTree');

        treePanel.setStoreLoad();
    },
    refreshData: function (record) {
        var me = this,
            store = me.getStore(),
            ids = me.getRecordIds(record);

        me.record = record;
        me.hadModify = false;
        store.removeAll();

        store.proxy.data = me.getFilterAttributeData(ids);
        store.load();
    }
})
