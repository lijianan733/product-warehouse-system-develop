/**
 * @author xiu
 * @date 2024/7/29
 */
Ext.Loader.syncRequire([
    'CGP.productpartprice.view.conditionComp',
    'CGP.product.view.productattributemapping.defaults.Defaults'
])
Ext.define('CGP.product.view.productattributemapping.controller.Controller', {
    id: JSGetQueryString('id'),
    compGather: {
        '标题项': 'Ext.ux.form.field.CreateTitleItem',
        'window下一步功能': 'Ext.ux.form.field.CreateNextStepWindow',
        'combo切换模板功能': 'Ext.ux.form.field.CreateChangeCombo',
        '范围输入框': 'Ext.ux.form.field.MinMaxField',
        '拉取中组件': 'Ext.ux.form.field.CreateLoadingComp',

    },
    //修改
    editQuery: function (url, jsonData, isEdit) {
        var data = [],
            method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';

        JSAjaxRequest(url, method, false, jsonData, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        }, true);
        return data
    },

    //查询
    getQuery: function (url) {
        var data = [];

        JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        }, true);
        return data;
    },

    //删除
    deleteQuery: function (url, store, otherConfig) {
        JSAjaxRequest(url, 'DELETE', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    callBack && callBack()
                }
            }
        }, true, otherConfig)
    },

    //获取url
    getUrl: function (author, params) {
        const id = params?.id;
        var urlGather = {
            mainUrl: 'api/colors',
            addPart: 'addPart',
            deletePart: 'deletePart',
            selectPart: 'selectPart' + id,
            deletePartGrid: 'deletePartGrid' + id
        }
        return adminPath + urlGather[author];
    },

    //异步修改存在加载动画
    asyncEditQuery: function (url, jsonData, isEdit, callFn, hideMsg, otherConfig) {
        var method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';

        JSAjaxRequest(url, method, true, jsonData, !hideMsg && i18n.getKey(successMsg), callFn, true, otherConfig);
    },

    // 过滤属性版本的get请求
    getAttributeVersionQuery: function (url, attributeVersionId) {
        var data = [];

        JSAjaxRequestForAttributeVersion(url, 'GET', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        }, false, attributeVersionId);
        return data;
    },

    // 过滤属性版本的edit请求
    editAttributeVersionQuery: function (url, jsonData, isEdit, attributeVersionId) {
        var data = [],
            method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';

        JSAjaxRequestForAttributeVersion(url, method, false, jsonData, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        }, true, attributeVersionId);
        return data
    },

    // 过滤属性版本的edit请求
    asyncEditAttributeVersionQuery: function (url, jsonData, isEdit, callFn, hideMsg, attributeVersionId) {
        var method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';


        JSAjaxRequestForAttributeVersion(url, method, true, jsonData, !hideMsg && i18n.getKey(successMsg), callFn, true, attributeVersionId);
    },

    // 获取过滤数据
    getFilteredValues: function (filters, data) {
        var result = new Set(); // 使用 Set 来存储唯一值

        data.forEach(item => {
            filters.forEach(filterItem => {
                var {name, value, type, operator} = filterItem,
                    isExactMatch = operator === 'exactMatch',
                    isValue, isType;

                // 处理嵌套属性
                var keys = name.split('.');
                var currentValue = item;

                for (var key of keys) {
                    if (currentValue[key] !== undefined) {
                        currentValue = currentValue[key];
                    } else {
                        currentValue = undefined; // 如果某个键不存在，直接退出
                        break;
                    }
                }

                // 判断类型
                isType = (typeof currentValue) === type;

                // 根据是否开启精确匹配或模糊匹配来判断
                if (isExactMatch) {
                    isValue = currentValue === value; // 精确匹配
                } else {
                    isValue = typeof currentValue === 'string' ? currentValue.includes(value) : currentValue === value; // 模糊匹配
                }

                if (isValue && isType) {
                    result.add(JSON.stringify(item)); // 使用 JSON.stringify 保证对象唯一性
                }
            });
        });

        // 将 Set 转换回数组并解析 JSON 字符串
        return Array.from(result).map(item => JSON.parse(item));
    },

    setLocalhostGridComboValue: function (id, storeData, comp) {
        var controller = this,
            params = [
                {"name": "id", "value": id, "type": "number"}
            ],
            filterItem = controller.getFilteredValues(params, storeData);

        comp.setValue(filterItem[0]);
    },

    // 获取Sku属性
    getSkuAttributes: function (productId, attributeVersionId, filterData, filterKey, isFilterSku) {
        var controller = this,
            url = adminPath + `api/products/configurable/${productId}/skuAttributes?attributeVersionId=${attributeVersionId}`,
            attributesData = controller.getQuery(url),
            newAttributesData = attributesData

        if (isFilterSku) {
            newAttributesData = attributesData.filter(item => item.isSku)
        }

        if (filterData?.length) {
            newAttributesData = newAttributesData.filter(item => { //过滤已选择属性
                var selectedDataIds = filterData.map(item => item[filterKey]);
                return !selectedDataIds.includes(item[filterKey])
            });
        }

        return newAttributesData
    },

    // 创建属性映射范围窗口
    createAttributeMappingScopeGridWindow: function (store, callBack) {
        var controller = this,
            isSku = true,
            storeData = store.proxy.data;

        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey('属性映射范围'),
            width: 1000,
            height: 700,
            items: [
                {
                    xtype: 'searchcontainer',
                    name: 'searchcontainer',
                    itemId: 'searchcontainer',
                    filterCfg: {
                        header: false,
                        height: 80,
                        layout: {
                            type: 'table',
                            columns: 3
                        },
                        defaults: {
                            isLike: false
                        },
                        searchActionHandler: function (btn) { //重写本地查询
                            var me = this,
                                form = me.ownerCt.ownerCt,
                                searchcontainer = form.ownerCt,
                                store = searchcontainer.grid.store,
                                filterData = form.getQuery()

                            if (filterData.length) {
                                store.proxy.data = controller.getFilteredValues(filterData, storeData);
                            } else {
                                store.proxy.data = storeData;
                            }
                            store.load();
                        },
                        items: [
                            {
                                xtype: 'numberfield',
                                name: 'id',
                                itemId: 'id',
                                fieldLabel: i18n.getKey('id'),
                            },
                            {
                                xtype: 'textfield',
                                name: 'code',
                                itemId: 'code',
                                fieldLabel: i18n.getKey('skuCode'),
                            },
                            {
                                xtype: 'textfield',
                                name: 'displayName',
                                fieldLabel: i18n.getKey('displayName'),
                                itemId: 'displayName'
                            },
                        ]
                    },
                    gridCfg: {
                        editAction: false,
                        deleteAction: false,
                        store: store,
                        columnDefaults: {
                            tdCls: 'vertical-middle',
                            align: 'center',
                            renderer: function (value, metadata, record) {
                                metadata.tdAttr = 'data-qtip ="' + value + '"';
                                return value
                            }
                        },
                        columns: [
                            {
                                dataIndex: 'id',
                                tdCls: 'vertical-middle',
                                width: 150,
                                text: i18n.getKey('id')
                            },
                            {
                                dataIndex: 'attribute',
                                width: 150,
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
                                width: 150,
                                text: i18n.getKey('skuCode')
                            },
                            {
                                text: i18n.getKey('displayName'),
                                dataIndex: 'displayName',
                                itemId: 'displayName',
                                tdCls: 'vertical-middle',
                                width: 150,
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
                                width: 150,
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
                        ]
                    }
                }
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            searchcontainer = win.getComponent('searchcontainer'),
                            selected = searchcontainer.grid.getSelectionModel().getSelection()

                        if (selected?.length) {
                            callBack && callBack(selected);
                            win.close();
                        } else {
                            Ext.Msg.alert('提示', '请至少选择一条数据!')
                        }
                    }
                }
            },
        }).show();
    },

    // 创建属性映射窗口
    createAttributeMappingFormWindow: function (data, originSourceProductStore, originTargetProductStore, callBack) {
        var controller = this,
            valueMappingTableStore = Ext.create('Ext.data.Store', {
                fields: ['id', 'sourceValue', 'targetValue'],
                pageSize: 1000,
                proxy: {
                    type: 'pagingmemory'
                },
                data: []
            }),
            isSku = true,
            defaults = Ext.create('CGP.product.view.productattributemapping.defaults.Defaults'),
            {config} = defaults,
            {valueMappingTable} = config,
            sourceProductStore = Ext.clone(originSourceProductStore),
            targetProductStore = Ext.clone(originTargetProductStore),
            sourceProductStoreData = Ext.clone(sourceProductStore.proxy.data),
            targetProductStoreData = Ext.clone(targetProductStore.proxy.data),
            contextStoreData = controller.getMergeContextStoreData(sourceProductStoreData, targetProductStoreData),
            contextStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
                data: contextStoreData
            });

        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey('属性映射'),
            width: 900,
            items: [
                {
                    xtype: 'errorstrickform',
                    itemId: 'form',
                    defaults: {
                        margin: '10 25 5 25',
                        allowBank: true,
                        width: 450
                    },
                    layout: 'vbox',
                    diyGetValue: function () {
                        var me = this,
                            result = {},
                            items = me.items.items;
                        items.forEach(item => {
                            var {name, disabled} = item;
                            if (!disabled) {
                                result[name] = item.diyGetValue ? item.diyGetValue() : item.getValue()
                            }
                        })
                        return result;
                    },
                    diySetValue: function (data) {
                        if (data) {
                            var me = this,
                                items = me.items.items,
                                mappingStrategy = 'direct',
                                {valueConvertExpression} = data;

                            if (valueConvertExpression) {
                                mappingStrategy = 'condition';
                            }

                            data['mappingStrategy'] = mappingStrategy;

                            items.forEach(item => {
                                var {name} = item;
                                item.diySetValue ? item.diySetValue(data[name]) : item.setValue(data[name])
                            })
                        }
                    },
                    items: [
                        {
                            xtype: 'hiddenfield',
                            name: 'id',
                            itemId: 'id',
                            value: JSGetUUID(),
                        },
                        {
                            xtype: 'hiddenfield',
                            name: 'clazz',
                            itemId: 'clazz',
                            value: 'com.qpp.cgp.domain.product.compatible.OneToOneConvertConfig'
                        },
                        {
                            xtype: 'gridcombo',
                            name: 'sourceConfigurableSkuAttributeCode',
                            itemId: 'sourceConfigurableSkuAttributeCode',
                            tipInfo: '源版本属性将规定目标版本属性的属性输入类型!',
                            editable: false,
                            autoScroll: true,
                            allowBlank: false,
                            multiSelect: false,
                            matchFieldWidth: false,
                            fieldLabel: i18n.getKey('源版本属性'),
                            displayField: 'code',
                            valueField: 'code',
                            store: sourceProductStore,
                            filterCfg: {
                                defaults: {
                                    margin: '5 0 5 0',
                                    isLike: false,
                                },
                                layout: {
                                    type: 'table',
                                    columns: 3
                                },
                                searchActionHandler: function (btn) { //重写本地查询
                                    var me = this,
                                        form = me.ownerCt.ownerCt,
                                        searchcontainer = form.ownerCt,
                                        store = searchcontainer.store,
                                        filterData = form.getQuery()

                                    if (filterData.length) {
                                        store.proxy.data = controller.getFilteredValues(filterData, sourceProductStoreData);
                                    } else {
                                        store.proxy.data = sourceProductStoreData;
                                    }
                                    store.load();
                                },
                                items: [
                                    {
                                        xtype: 'numberfield',
                                        name: 'id',
                                        itemId: 'id',
                                        fieldLabel: i18n.getKey('id'),
                                    },
                                    {
                                        xtype: 'textfield',
                                        name: 'code',
                                        itemId: 'code',
                                        fieldLabel: i18n.getKey('skuCode'),
                                    },
                                    {
                                        xtype: 'textfield',
                                        name: 'displayName',
                                        fieldLabel: i18n.getKey('displayName'),
                                        itemId: 'displayName'
                                    },
                                ]
                            },
                            diySetValue: function (data) {
                                if (data) {
                                    var me = this,
                                        filters = [{
                                            "name": "code",
                                            "value": data,
                                            "type": "string",
                                            "operator": "exactMatch"
                                        }],
                                        item = controller.getFilteredValues(filters, sourceProductStoreData);

                                    me.setValue(item);
                                }
                            },
                            diyGetValue: function () {
                                var me = this,
                                    attribute = me.getAttributesData();

                                return attribute['code'];
                            },
                            getAttributesData: function () {
                                var me = this,
                                    dataObject = me.getValue(),
                                    code = me.getDisplayValue();

                                return dataObject[code];
                            },
                            gridCfg: {
                                store: sourceProductStore,
                                height: 400,
                                width: 1100,
                                autoScroll: true,
                                columnDefaults: {
                                    align: 'center'
                                },
                                columns: [
                                    {
                                        xtype: 'rownumberer',
                                        tdCls: 'vertical-middle',
                                        width: 60
                                    },
                                    {
                                        dataIndex: 'id',
                                        tdCls: 'vertical-middle',
                                        width: 150,
                                        text: i18n.getKey('id')
                                    },
                                    {
                                        dataIndex: 'code',
                                        width: 150,
                                        text: i18n.getKey('skuCode')
                                    },
                                    {
                                        text: i18n.getKey('displayName'),
                                        dataIndex: 'displayName',
                                        itemId: 'displayName',
                                        tdCls: 'vertical-middle',
                                        width: 150,
                                        renderer: function (value, metadata) {
                                            metadata.tdAttr = 'data-qtip="' + value + '"';
                                            return value;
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
                                ],
                                bbar: {
                                    xtype: 'pagingtoolbar',
                                    store: sourceProductStore,
                                    displayInfo: true, // 是否 ? 示， 分 ? 信息
                                    displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                                    emptyMsg: i18n.getKey('noData')
                                }
                            },
                            listeners: {
                                afterrender: function (comp) {
                                    /* setTimeout(item => {
                                         controller.setLocalhostGridComboValue(50980282, sourceProductStoreData, comp) //55067305 70
                                     }, 1000)*/
                                },
                                change: function (combo, newValue, oldValue) {
                                    if (!Ext.Object.isEmpty(newValue)) {
                                        var form = combo.ownerCt,
                                            targetConfigurableSkuAttributeCode = form.getComponent('targetConfigurableSkuAttributeCode'),
                                            valueMappingTable = form.getComponent('valueMappingTable'),
                                            mappingStrategy = form.getComponent('mappingStrategy'),
                                            {type} = mappingStrategy.getValue(),
                                            targetConfigurableSkuAttributeCodeStore = targetConfigurableSkuAttributeCode.store,
                                            selectAttributesData = combo.getAttributesData(),
                                            {attribute} = selectAttributesData,
                                            {selectType} = attribute,
                                            isNON = selectType === 'NON', //是否是输入型
                                            isDirect = type === 'direct',
                                            isHidden = isDirect && !isNON,
                                            filters = [
                                                {
                                                    "name": "attribute.selectType",
                                                    "value": selectType,
                                                    "type": "string",
                                                    "operator": "exactMatch"
                                                }
                                            ],
                                            result = controller.getFilteredValues(filters, targetProductStoreData);

                                        targetConfigurableSkuAttributeCodeStore.proxy.data = result;
                                        targetConfigurableSkuAttributeCodeStore.load();
                                        controller.setCompDisabledAndVisible(valueMappingTable, isHidden, !isHidden); //只有选项型有属性值映射

                                        if (!Ext.Object.isEmpty(oldValue)) {
                                            var oldSelectAttributesData = Object.values(oldValue)[0],
                                                oldSelectType = oldSelectAttributesData['attribute']['selectType'];

                                            if (oldSelectType !== selectType) {
                                                targetConfigurableSkuAttributeCode.setValue({});
                                            }
                                        }
                                    }
                                }
                            }
                        },
                        {
                            xtype: 'gridcombo',
                            name: 'targetConfigurableSkuAttributeCode',
                            itemId: 'targetConfigurableSkuAttributeCode',
                            tipInfo: '目标版本属性关联源版本属性的属性输入类型,保持一致!',
                            editable: false,
                            allowBlank: false,
                            multiSelect: false,
                            matchFieldWidth: false,
                            fieldLabel: i18n.getKey('目标版本属性'),
                            displayField: 'code',
                            valueField: 'code',
                            store: Ext.create('Ext.data.Store', {
                                model: 'CGP.product.view.managerskuattribute.model.SkuAttributeGridModel',
                                pageSize: 1000,
                                proxy: {
                                    type: 'pagingmemory'
                                },
                                data: targetProductStoreData
                            }),
                            filterCfg: {
                                defaults: {
                                    margin: '5 0 5 0',
                                    isLike: false,
                                },
                                layout: {
                                    type: 'table',
                                    columns: 3
                                },
                                searchActionHandler: function (btn) { //重写本地查询
                                    var me = this,
                                        form = me.ownerCt.ownerCt,
                                        searchcontainer = form.ownerCt,
                                        store = searchcontainer.store,
                                        filterData = form.getQuery()

                                    if (filterData.length) {
                                        store.proxy.data = controller.getFilteredValues(filterData, targetProductStoreData);
                                    } else {
                                        store.proxy.data = targetProductStore;
                                    }
                                    store.load();
                                },
                                items: [
                                    {
                                        xtype: 'numberfield',
                                        name: 'id',
                                        itemId: 'id',
                                        fieldLabel: i18n.getKey('id'),
                                    },
                                    {
                                        xtype: 'textfield',
                                        name: 'code',
                                        itemId: 'code',
                                        fieldLabel: i18n.getKey('skuCode'),
                                    },
                                    {
                                        xtype: 'textfield',
                                        name: 'displayName',
                                        fieldLabel: i18n.getKey('displayName'),
                                        itemId: 'displayName'
                                    },
                                ]
                            },
                            autoScroll: true,
                            diySetValue: function (data) {
                                if (data) {
                                    var me = this,
                                        filters = [{
                                            "name": "code",
                                            "value": data,
                                            "type": "string",
                                            "operator": "exactMatch"
                                        }],
                                        item = controller.getFilteredValues(filters, targetProductStoreData);

                                    me.setValue(item);
                                }
                            },
                            diyGetValue: function () {
                                var me = this,
                                    attribute = me.getAttributesData();

                                return attribute['code'];
                            },
                            getAttributesData: function () {
                                var me = this,
                                    dataObject = me.getValue(),
                                    code = me.getDisplayValue();

                                return dataObject[code];
                            },
                            gridCfg: {
                                store: targetProductStore,
                                height: 400,
                                width: 1100,
                                autoScroll: true,
                                columnDefaults: {
                                    align: 'center'
                                },
                                columns: [
                                    {
                                        xtype: 'rownumberer',
                                        tdCls: 'vertical-middle',
                                        width: 60
                                    },
                                    {
                                        dataIndex: 'id',
                                        tdCls: 'vertical-middle',
                                        width: 150,
                                        text: i18n.getKey('id')
                                    },
                                    {
                                        dataIndex: 'code',
                                        width: 150,
                                        text: i18n.getKey('skuCode')
                                    },
                                    {
                                        text: i18n.getKey('displayName'),
                                        dataIndex: 'displayName',
                                        itemId: 'displayName',
                                        tdCls: 'vertical-middle',
                                        width: 150,
                                        renderer: function (value, metadata) {
                                            metadata.tdAttr = 'data-qtip="' + value + '"';
                                            return value;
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
                                ],
                                bbar: {
                                    xtype: 'pagingtoolbar',
                                    store: sourceProductStore,
                                    displayInfo: true, // 是否 ? 示， 分 ? 信息
                                    displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                                    emptyMsg: i18n.getKey('noData')
                                }
                            },
                            listeners: {
                                afterrender: function (comp) {
                                    /* setTimeout(item => {
                                         controller.setLocalhostGridComboValue(50980279, targetProductStoreData, comp)
                                     }, 1000)*/
                                },
                                change: function (combo, newValue, oldValue) {
                                    var form = combo.ownerCt,
                                        valueMappingTable = form.getComponent('valueMappingTable');

                                    if (!Ext.isEmpty(oldValue)) {
                                        /* Ext.Msg.confirm('提示', '切换目标属性将导致所配置的属性映射出错! 是否清空所有配置?', function (selector) {
                                             if (selector === 'yes') {
                                                 valueMappingTable.clearGridStore();
                                             }
                                         })*/
                                    }

                                    valueMappingTable.setBtnCreateDisabled(!newValue);
                                }
                            }
                        },
                        {
                            xtype: 'radiogroup',
                            width: 350,
                            name: 'mappingStrategy',
                            itemId: 'mappingStrategy',
                            fieldLabel: i18n.getKey('映射策略'),
                            allowBlank: false,
                            diySetValue: function (data) {
                                if (data) {
                                    var me = this;
                                    me.setValue({
                                        type: data
                                    })
                                }
                            },
                            items: [
                                {boxLabel: '直接映射', name: 'type', inputValue: 'direct', checked: true},
                                {boxLabel: '条件映射', name: 'type', inputValue: 'condition'},
                            ],
                            listeners: {
                                change: function (field, newValue, oldValue) {
                                    var form = field.ownerCt,
                                        {type} = newValue,
                                        isDirect = type === 'direct',
                                        valueConvertExpression = form.getComponent('valueConvertExpression'),
                                        valueMappingTable = form.getComponent('valueMappingTable'),
                                        sourceConfigurableSkuAttributeCode = form.getComponent('sourceConfigurableSkuAttributeCode'),
                                        mappingStrategyGather = {
                                            direct: function () {

                                            },
                                            condition: function () {

                                            },
                                        }

                                    controller.setCompDisabledAndVisible(valueConvertExpression, !isDirect, isDirect)
                                    controller.setCompDisabledAndVisible(valueMappingTable, isDirect, !isDirect)
                                }
                            }
                        },
                        {
                            xtype: 'gridfieldwithcrudv2',
                            hideLabel: true,
                            allowBlank: true,
                            hidden: true,
                            disabled: true,
                            isValidForItems: false,
                            itemId: 'valueMappingTable',
                            name: 'valueMappingTable',
                            width: 700,
                            maxHeight: 400,
                            fieldLabel: i18n.getKey('属性值映射'),
                            winConfig: {},
                            diySetValue: function (data) {
                                if (data) {
                                    var me = this,
                                        grid = me._grid,
                                        result = data.map(item => {
                                            return Ext.Object.merge({
                                                id: JSGetUUID(),
                                            }, item)
                                        });

                                    grid.store.proxy.data = result;
                                    grid.store.load();
                                }
                            },
                            clearGridStore: function () {
                                var me = this,
                                    grid = me._grid;

                                grid.store.proxy.data = [];
                                grid.store.load();
                            },
                            setBtnCreateDisabled: function (disabled) {
                                var me = this,
                                    grid = me._grid,
                                    tools = grid.getDockedItems('toolbar[dock="top"]')[0],
                                    btnCreate = tools.getComponent('btnCreate');

                                btnCreate.setDisabled(disabled);
                            },
                            gridConfig: {
                                tbar: {
                                    hiddenButtons: ['read', 'clear', 'config', 'help', 'export', 'import'],
                                    btnCreate: {
                                        disabled: true,
                                        handler: function (btn) {
                                            var grid = btn.ownerCt.ownerCt,
                                                gridStore = grid.store,
                                                gridStoreData = gridStore.proxy.data,
                                                attributeConversionScope = grid.ownerCt,
                                                form = attributeConversionScope.ownerCt,
                                                sourceConfigurableSkuAttributeCode = form.getComponent('sourceConfigurableSkuAttributeCode'),
                                                targetConfigurableSkuAttributeCode = form.getComponent('targetConfigurableSkuAttributeCode'),
                                                sourceAttributesData = sourceConfigurableSkuAttributeCode.getAttributesData(),
                                                targetAttributesData = targetConfigurableSkuAttributeCode.getAttributesData(),
                                                attributeGather = {
                                                    source: sourceAttributesData,
                                                    target: targetAttributesData,
                                                }

                                            controller.createAttributeValueMappingFormWindow(null, attributeGather, function (data) {
                                                grid.store.proxy.data.push(data)
                                                grid.store.load();
                                            })
                                        }
                                    },
                                    btnDelete: {
                                        handler: function (btn) {
                                            var grid = btn.ownerCt.ownerCt,
                                                store = grid.store,
                                                gridStoreData = store.proxy.data,
                                                selected = grid.getSelectionModel().getSelection(),
                                                selectIds = selected.map(item => item.get('id'));

                                            if (selectIds?.length) {
                                                Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('是否删除选中数据!'), function (selector) {
                                                    if (selector === 'yes') {
                                                        store.proxy.data = gridStoreData.filter(item => {
                                                            var itemId = item['id'];

                                                            return !selectIds.includes(itemId);
                                                        })
                                                        store.load();
                                                    }
                                                })
                                            } else {
                                                Ext.Msg.alert('提示', '请选择需删除数据!');
                                            }
                                        }
                                    }
                                },
                                selType: 'checkboxmodel',
                                editHandler: function (view, rowIndex, colIndex, icon, event, record) {
                                    var grid = view.ownerCt,
                                        gridStore = grid.store,
                                        gridStoreData = gridStore.proxy.data,
                                        attributeConversionScope = grid.ownerCt,
                                        form = attributeConversionScope.ownerCt,
                                        sourceConfigurableSkuAttributeCode = form.getComponent('sourceConfigurableSkuAttributeCode'),
                                        targetConfigurableSkuAttributeCode = form.getComponent('targetConfigurableSkuAttributeCode'),
                                        sourceAttributesData = sourceConfigurableSkuAttributeCode.getAttributesData(),
                                        targetAttributesData = targetConfigurableSkuAttributeCode.getAttributesData(),
                                        attributeGather = {
                                            source: sourceAttributesData,
                                            target: targetAttributesData,
                                        }

                                    controller.createAttributeValueMappingFormWindow(record.data, attributeGather, function (data) {
                                        grid.store.proxy.data.push(data)
                                        grid.store.load();
                                    })
                                },
                                store: valueMappingTableStore,
                                columns: [
                                    {
                                        text: i18n.getKey('源产品属性值'),
                                        dataIndex: 'sourceValue',
                                        align: 'center',
                                        flex: 1,
                                        sortable: false,
                                        renderer: function (value, metadata) {
                                            metadata.tdAttr = 'data-qtip="' + value + '"';
                                            return value;
                                        }
                                    },
                                    {
                                        text: i18n.getKey('目标产品属性值'),
                                        dataIndex: 'targetValue',
                                        align: 'center',
                                        flex: 1,
                                        sortable: false,
                                        renderer: function (value, metadata) {
                                            metadata.tdAttr = 'data-qtip="' + value + '"';
                                            return value;
                                        }
                                    },
                                ],
                            },
                            listeners: {
                                afterrender: function (comp) {
                                    /*  setTimeout(item => {
                                          comp.diySetValue(valueMappingTable);
                                      }, 1000)*/
                                },
                            }
                        },
                        {
                            xtype: 'expression_textarea',
                            name: 'valueConvertExpression',
                            itemId: 'valueConvertExpression',
                            width: 800,
                            minHeight: 350,
                            hidden: true,
                            header: false,
                            disabled: true,
                            allowBlank: false,
                            hideCollapseTool: false,
                            labelAlign: 'left',
                            fieldLabel: i18n.getKey('值映射表达式'),
                            contentAttributeStore: contextStore,
                            hideToolbar: {
                                hideExpression: true,
                                hideTest: true,
                            },
                            diySetValue: function (data) {
                                if (data) {
                                    var me = this;

                                    me.setDTO({
                                        operation: data
                                    });
                                }
                            },
                            diyGetValue: function () {
                                var me = this,
                                    expression = me.getValue()

                                return {
                                    "resultType": "Map",
                                    "expressionEngine": "JavaScript",
                                    "inputs": [],
                                    "expression": expression,
                                    "clazz": "com.qpp.cgp.expression.Expression",
                                }
                            }
                        },
                    ],
                    listeners: {
                        afterrender: function (comp) {
                            data && comp.diySetValue(data);
                        }
                    }
                },
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            form = win.getComponent('form'),
                            formData = form.diyGetValue(),
                            result = {};

                        if (form.isValid()) {
                            console.log(formData);
                            callBack && callBack(formData);
                            win.close();
                        }
                    }
                }
            },
        }).show();
    },

    // 获取合并上下文的store
    getMergeContextStoreData: function (sourceProductStoreData, targetProductStoreData) {
        var sourceData = sourceProductStoreData.map(item => {
                var {attribute} = item;
                return Ext.Object.merge(attribute, {
                    key: attribute['code'],
                    attrOptions: attribute['options'],
                    displayName: item.displayName,
                    required: item.required,
                    isDesc: item.isDesc,//是否为Design属性
                    isSku: item.isSku,//boolean
                    type: 'attribute',//无实际作用
                    path: 'attrs',
                    keyType: 'skuId',
                    keyTypeDisplay: '源版本属性',//用于分组展示title
                    code: item.code,
                    attributeInfo: item,
                    allowArgsToAttrs: false,//是否允许转成attrs
                })
            }),
            targetData = targetProductStoreData.map(item => {
                var {attribute} = item;
                return Ext.Object.merge(attribute, {
                    key: attribute['code'],
                    attrOptions: attribute['options'],
                    displayName: item.displayName,
                    required: item.required,
                    isDesc: item.isDesc,//是否为Design属性
                    isSku: item.isSku,//boolean
                    type: 'attribute',//无实际作用
                    path: 'attrs',
                    keyType: 'skuCode',
                    keyTypeDisplay: '目标版本属性',//用于分组展示title
                    code: item.code,
                    attributeInfo: item,
                    allowArgsToAttrs: false,//是否允许转成attrs
                })
            })

        return Ext.Array.merge(sourceData, targetData);
    },

    // 创建属性值映射窗口
    createAttributeValueMappingFormWindow: function (data, attributeGather, callBack) {
        var controller = this,
            {source, target} = attributeGather;

        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey('属性值映射'),
            items: [
                {
                    xtype: 'errorstrickform',
                    itemId: 'form',
                    defaults: {
                        margin: '10 25 5 25',
                        allowBlank: false,
                    },
                    layout: 'vbox',
                    diyGetValue: function () {
                        var me = this,
                            result = {},
                            items = me.items.items;
                        items.forEach(item => {
                            var name = item['name'];
                            result[name] = item.diyGetValue ? item.diyGetValue() : item.getValue()
                        })
                        return result;
                    },
                    diySetValue: function (data) {
                        var me = this,
                            items = me.items.items;
                        items.forEach(item => {
                            var {name} = item;
                            item.diySetValue ? item.diySetValue(data[name]) : item.setValue(data[name])
                        })
                    },
                    items: [
                        {
                            xtype: 'hiddenfield',
                            name: 'id',
                            itemId: 'id',
                            value: JSGetUUID(),
                        },
                        {
                            xtype: 'conditionComp',
                            name: 'sourceValue',
                            itemId: 'sourceValue',
                            data: source,
                            tipInfo: '源版本属性值',
                            isEnableCondition: false,
                            diyGetValue: function () {
                                var me = this,
                                    {attribute} = source,
                                    {options} = attribute,
                                    selectOptionId = me.diyGetSelectValue(),
                                    filters = [{
                                        "name": "id",
                                        "value": selectOptionId,
                                        "type": "number",
                                        "operator": "exactMatch"
                                    }],
                                    optionItem = controller.getFilteredValues(filters, options)[0]

                                return optionItem['value'];
                            },
                            diySetValue: function (data) {
                                if (data) {
                                    var me = this,
                                        {attribute} = source,
                                        {options} = attribute,
                                        filters = [{
                                            "name": "value",
                                            "value": data,
                                            "type": "string",
                                            "operator": "exactMatch"
                                        }],
                                        optionItem = controller.getFilteredValues(filters, options)[0]

                                    if (optionItem) {
                                        me.diySetSelectValue(optionItem['id']);
                                    }
                                }
                            },
                        },
                        {
                            xtype: 'conditionComp',
                            name: 'targetValue',
                            itemId: 'targetValue',
                            data: target,
                            tipInfo: '目标版本属性值',
                            isEnableCondition: false,
                            diyGetValue: function () {
                                var me = this,
                                    {attribute} = target,
                                    {options} = attribute,
                                    selectOptionId = me.diyGetSelectValue(),
                                    filters = [{
                                        "name": "id",
                                        "value": selectOptionId,
                                        "type": "number",
                                        "operator": "exactMatch"
                                    }],
                                    optionItem = controller.getFilteredValues(filters, options)[0]

                                return optionItem['value'];
                            },
                            diySetValue: function (data) {
                                if (data) {
                                    var me = this,
                                        {attribute} = target,
                                        {options} = attribute,
                                        filters = [{
                                            "name": "value",
                                            "value": data,
                                            "type": "string",
                                            "operator": "exactMatch"
                                        }],
                                        optionItem = controller.getFilteredValues(filters, options)[0]

                                    if (optionItem) {
                                        me.diySetSelectValue(optionItem['id']);
                                    }
                                }
                            },
                        },
                    ],
                    listeners: {
                        afterrender: function (comp) {
                            data && comp.diySetValue(data);
                        }
                    }
                },
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            form = win.getComponent('form'),
                            formData = form.diyGetValue(),
                            result = {};

                        if (form.isValid()) {
                            console.log(formData);
                            callBack && callBack(formData);
                            win.close();
                        }
                    }
                }
            },
        }).show();
    },

    // 设置组件禁用和显示
    setCompDisabledAndVisible: function (comp, isVisible, isDisabled) {
        comp.setVisible(isVisible);
        comp.setDisabled(isDisabled);
    },

    //创建查看表达式窗口
    createCheckExpressionWindow: function (data) {
        var contextStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
            data: []
        });
        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey('属性值映射'),
            items: [
                {
                    xtype: 'errorstrickform',
                    itemId: 'form',
                    defaults: {
                        allowBlank: true,
                    },
                    layout: 'fit',
                    diyGetValue: function () {
                        var me = this,
                            result = {},
                            items = me.items.items;
                        items.forEach(item => {
                            var name = item['name'];
                            result[name] = item.diyGetValue ? item.diyGetValue() : item.getValue()
                        })
                        return result;
                    },
                    diySetValue: function (data) {
                        var me = this,
                            items = me.items.items;
                        items.forEach(item => {
                            var {name} = item;
                            item.diySetValue ? item.diySetValue(data[name]) : item.setValue(data[name])
                        })
                    },
                    items: [
                        {
                            xtype: 'expression_textarea',
                            name: 'valueConvertExpression',
                            itemId: 'valueConvertExpression',
                            width: 800,
                            minHeight: 350,
                            header: false,
                            allowBlank: false,
                            hideCollapseTool: false,
                            labelAlign: 'left',
                            contentAttributeStore: contextStore,
                            hideToolbar: {
                                hideExpression: true,
                                hideEdit: true,
                                hideTest: true,
                            },
                            diySetValue: function (data) {
                                if (data) {
                                    var me = this;

                                    me.setDTO({
                                        operation: data
                                    });
                                }
                            },
                            diyGetValue: function () {
                                var me = this,
                                    expression = me.getValue()

                                return {
                                    "resultType": "Map",
                                    "expressionEngine": "JavaScript",
                                    "inputs": [],
                                    "expression": expression,
                                    "clazz": "com.qpp.cgp.expression.Expression",
                                }
                            }
                        },
                    ],
                    listeners: {
                        afterrender: function (comp) {
                            data && comp.diySetValue(data);
                        }
                    }
                },
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    hidden: true,
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            form = win.getComponent('form'),
                            formData = form.diyGetValue(),
                            result = {};

                        if (form.isValid()) {
                            console.log(formData);
                            callBack && callBack(formData);
                            win.close();
                        }
                    }
                }
            },
        }).show();
    },

    editAttributeMappingData: function (id, data) {
        var controller = this,
            suffix = 'api/...',
            isEdit = !!id,
            {targetVersion, attributeConversionScope} = data,
            url = adminPath + isEdit ? `${suffix}/${id}` : suffix;

       /* controller.asyncEditQuery(url, data, isEdit, function () {
            controller.editAttributeConversionScope(targetVersion, attributeConversionScope, function () {
                location.reload();
            })
        })*/
    },

    getAttributeMappingData: function (versionId) {
        var result = {
            id: null,
            data: null
        };

        if (versionId) {
            var controller = this,
                url = `api/...?versionId=${versionId}`,
                // data = controller.getQuery(url),
                data = {
                    "id": 123566,
                    "sourceVersion": "50980247",
                    "targetVersion": "53103394",
                    "attributeConversions": [
                        {
                            "id": "38d6630b-d494-4b85-e689-9a5f1e987bc0",
                            "clazz": "com.qpp.cgp.domain.product.compatible.OneToOneConvertConfig",
                            "sourceConfigurableSkuAttributeCode": "Stars_Card_Finish_Product_",
                            "targetConfigurableSkuAttributeCode": "Stars_Card_Print_Sides",
                            "valueMappingTable": [
                                {
                                    "id": "d21f8ef6-b0b6-49e5-a913-db45ee6ee67c",
                                    "sourceValue": "Double cut with full bleed to edge, straight corner",
                                    "targetValue": "both sides"
                                }
                            ],
                            "valueConvertExpression": null
                        },
                        {
                            "id": "b0d21257-b491-41be-f27c-7107f2bbdc9e",
                            "clazz": "com.qpp.cgp.domain.product.compatible.OneToOneConvertConfig",
                            "sourceConfigurableSkuAttributeCode": "Stars_Card_Stacking",
                            "targetConfigurableSkuAttributeCode": "Stars_Card_Stacking",
                            "valueMappingTable": [],
                            "valueConvertExpression": null
                        },
                        {
                            "id": "5bd58754-1e00-42b7-99d2-1592bda6b52f",
                            "clazz": "com.qpp.cgp.domain.product.compatible.OneToOneConvertConfig",
                            "sourceConfigurableSkuAttributeCode": "Stars_Card_Finish_Product_",
                            "targetConfigurableSkuAttributeCode": "Stars_Card_Finish_Product_",
                            "valueMappingTable": [],
                            "valueConvertExpression": {
                                "resultType": "Map",
                                "expressionEngine": "JavaScript",
                                "inputs": [],
                                "expression": "var valueMap = {};\nif (attrs['P_packaging'] === '收縮包裝' && sourceValue === null) {\n    valueMap[targetConfigurableSkuAttributeCode] = targetValue;\n    return valueMap\n}\nif (attrs['P_packaging'] === '個性化彩盒') {\n    valueMap[targetConfigurableSkuAttributeCode] = sourceValue;\n    return valueMap\n}\nvalueMap[targetConfigurableSkuAttributeCode] = sourceValue;\nreturn valueMap",
                                "clazz": "com.qpp.cgp.expression.Expression"
                            }
                        },
                        {
                            "id": "71c72f3b-4b7e-4d56-b6e9-40641936fb90",
                            "clazz": "com.qpp.cgp.domain.product.compatible.OneToOneConvertConfig",
                            "sourceConfigurableSkuAttributeCode": "nantestColor",
                            "targetConfigurableSkuAttributeCode": "diy_config",
                            "valueMappingTable": [
                                {
                                    "id": "fb161a24-1ff0-4b31-f969-308814daf886",
                                    "sourceValue": "green",
                                    "targetValue": "Gloss Linen"
                                },
                                {
                                    "id": "d67e6050-06be-4319-eb37-3f0d03d286f9",
                                    "sourceValue": "red",
                                    "targetValue": "Matte Standard"
                                }
                            ],
                            "valueConvertExpression": null
                        }
                    ]
                },
                targetVersionId = data['targetVersion'],
                attributeConversionScope = controller.getAttributeConversionScope(targetVersionId),
                {attributes} = attributeConversionScope,
                dataId = data['id'],
                setData = Ext.Object.merge(data, {
                    attributeConversionScope: attributes
                })

            result = {
                id: dataId,
                data: setData
            };
        }

        return result;
    },

    editAttributeConversionScope: function (versionId, data, callBack) {
        var controller = this,
            suffix = 'api/...',
            url = adminPath + suffix,
            result = {
                versionedProductAttributeId: versionId,
                attributes: data,
            }

        controller.asyncEditQuery(url, result, true, function () {
            callBack && callBack();
        })
    },

    getAttributeConversionScope: function (versionId) {
        var controller = this,
            url = `api/.../versionId=${versionId}`,
            // result = controller.getQuery(url) || [],
            result = {
                versionedProductAttributeId: versionId,
                attributes: [
                    "Stars_Card_Print_Sides",
                    "Stars_Card_Finish_Product_",
                    "Stars_Card_Stacking",
                    "diy_config",
                    "Gold_Foil_Stamping_"
                ],
            }

        return result;
    }
})