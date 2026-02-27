/**
 * @author xiu
 * @date 2025/8/26
 */
Ext.define('CGP.randomcardconfig.controller.Controller', {
    compGather: {
        '标题项': 'Ext.ux.form.field.CreateTitleItem',
        'window下一步功能': 'Ext.ux.form.field.CreateNextStepWindow',
        'combo切换模板功能': 'Ext.ux.form.field.CreateChangeCombo',
        '范围输入框': 'Ext.ux.form.field.MinMaxField',
        '拉取中组件': 'Ext.ux.form.field.CreateLoadingComp',
    },

    //修改
    editQuery: function (url, jsonData, isEdit, otherConfig) {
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
        }, true, otherConfig);
        return data
    },

    //查询
    getQuery: function (url, otherConfig) {
        var data = [];

        JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        }, false, otherConfig);
        return data;
    },

    //删除
    deleteQuery: function (url, callBack, otherConfig) {
        JSAjaxRequest(url, 'DELETE', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    callBack && callBack();
                }
            }
        }, true, otherConfig)
    },

    //异步修改存在加载动画
    asyncEditQuery: function (url, jsonData, isEdit, callFn, hideMsg, otherConfig) {
        var method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';

        JSAjaxRequest(url, method, true, jsonData, !hideMsg && i18n.getKey(successMsg), callFn, true, otherConfig);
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
    asyncEditAttributeVersionQuery: function (url, jsonData, isEdit, callFn, hideMsg, attributeVersionId) {
        var method = isEdit ? 'PUT' : 'POST',
            successMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';

        JSAjaxRequestForAttributeVersion(url, method, true, jsonData, !hideMsg && i18n.getKey(successMsg), callFn, true, attributeVersionId);
    },

    // 创建form窗口
    createFormWindow: function (data, callBack) {
        var controller = this,
            id = data.id,
            isEdit = !!data;

        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey('xxxx'),
            width: 800,
            height: 400,
            items: [
                {
                    xtype: 'errorstrickform',
                    itemId: 'form',
                    defaults: {
                        margin: '10 25 5 25',
                        allowBank: true
                    },
                    layout: 'vbox',
                    diyGetValue: function () {
                        var me = this,
                            result = null,
                            items = me.items.items;
                        items.forEach(item => {
                            result = item.diyGetValue ? item.diyGetValue() : item.getValue()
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
                    items: [],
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
                            suffixUrl = isEdit ? '' : 'api/smtManufactureCenterSelectConfigs',
                            url = adminPath + suffixUrl,
                            form = win.getComponent('form'),
                            formData = form.diySetValue(),
                            result = {};


                        if (form.isValid()) {
                            console.log(formData);
                            controller.asyncEditQuery(url, result, isEdit, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    if (responseText.success) {
                                        callBack && callBack(responseText.data);
                                        win.close();
                                    }
                                }
                            })
                        }
                    }
                }
            },
        }).show();
    },

    // 创建grid窗口
    createGridWindow: function (store, callBack) {
        var controller = this
        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey('xxxx'),
            width: 800,
            height: 400,
            items: [
                {
                    xtype: 'searchcontainer',
                    name: 'searchcontainer',
                    itemId: 'searchcontainer',
                    filterCfg: {
                        height: 60,
                        layout: {
                            type: 'table',
                            columns: 2
                        },
                        defaults: {
                            isLike: false
                        },
                        items: [
                            {
                                xtype: 'textfield',
                                name: '_id',
                                itemId: 'id',
                                fieldLabel: i18n.getKey('id'),
                            },
                            {
                                xtype: 'textfield',
                                name: 'name',
                                itemId: 'name',
                                fieldLabel: i18n.getKey('name'),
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
                        editAction: true,
                        deleteAction: true,
                        store: store,
                        columnDefaults: {
                            tdCls: 'vertical-middle',
                            align: 'center',
                            renderer: function (value, metadata, record) {
                                metadata.tdAttr = 'data-qtip ="' + value + '"';
                                return value
                            }
                        },
                        editActionHandler: function (grid, rowIndex, colIndex) {

                        },
                        deleteActionHandler: function (view, colInde, rowInde, el, event, record, dom) {

                        },
                        tbar: [
                            {
                                text: i18n.getKey('add'),
                                iconCls: 'icon_add',
                                handler: function (btn) {

                                }
                            },
                            {
                                text: i18n.getKey('delete'),
                                iconCls: 'icon_delete',
                                handler: function (btn) {

                                }
                            }
                        ],
                        columns: [
                            {
                                text: i18n.getKey('id'),
                                dataIndex: '_id',
                                width: 180,
                                tdCls: 'vertical-middle',
                                itemId: 'id',
                                sortable: true
                            },
                            {
                                text: i18n.getKey('name'),
                                dataIndex: 'name',
                                width: 180,
                                itemId: 'name',
                            },
                            {
                                text: i18n.getKey('displayName'),
                                dataIndex: 'displayName',
                                flex: 1,
                                itemId: 'displayName',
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
                            suffixUrl = 'api/smtManufactureCenterSelectConfigs',
                            url = adminPath + suffixUrl,
                            searchcontainer = win.getComponent('searchcontainer'),
                            selected = searchcontainer.grid.getSelectionModel().getSelection(),
                            result = {};

                        if (selected?.length) {
                            controller.asyncEditQuery(url, result, false, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    if (responseText.success) {
                                        callBack && callBack(responseText.data);
                                        win.close();
                                    }
                                }
                            })
                        } else {
                            Ext.Msg.alert('提示', '请至少选择一条数据!')
                        }
                    }
                }
            },
        }).show();
    },

    // 向iframe外发送数据
    postIframeData: function (name, data) {
        /*var authIframe = document.getElementById('tabs_iframe_' + name);
        authIframe && window.parent.postMessage(JSON.stringify(data), '*');*/
        window.parent.postMessage(JSON.stringify(data), '*')
    },

    // 接收iframe信息 用于tab点击时会传递点击回调{type: 'selected',args: true}
    getIframeInfoFn: function (message, callBack, overTime) {
        // 设置加载超时处理
        var loadTime = null;
        if (overTime) {
            loadTime = setTimeout(() => {
                JSSetLoading(false);
                Ext.Msg.alert('提示', message, function () {
                    location.reload();
                });
            }, overTime)
        }

        window.addEventListener('message', (e) => {
            try {
                // 清理超时定时器
                callBack && callBack(e, loadTime);
            } catch (error) {
                console.log(error);
            }
        });
    },

    /**
     * 获取过滤后的对象数组
     * @param {Array} filters - 过滤条件数组
     * @param {Array} data - 原始数据数组
     * @returns {Array} 过滤后的对象数组
     */
    getFilteredValues: function (filters, data) {
        return data.filter(item => {
            return filters.every(filter => {
                const {name, value, type, operator = 'exactMatch'} = filter;

                // 获取嵌套属性值
                const props = name.split('.');
                let current = item;
                for (const prop of props) {
                    if (!current || typeof current !== 'object') return false;
                    current = current[prop];
                    if (current === undefined) return false;
                }

                // 类型检查
                if (type && typeof current !== type) return false;

                // 处理模糊查询语法
                if (typeof value === 'string' && value.startsWith('%') && value.endsWith('%')) {
                    const searchText = value.slice(1, -1);
                    return String(current).includes(searchText);
                }

                // 值匹配逻辑
                switch (operator) {
                    case 'exactMatch':
                        return current === value;
                    case 'contains':
                        return String(current).includes(String(value));
                    case 'startsWith':
                        return String(current).startsWith(String(value));
                    case 'endsWith':
                        return String(current).endsWith(String(value));
                    default:
                        return current == value;
                }
            });
        });
    },

    /*//获取过滤key value后的对象
    getFilteredValues: function (filters, data) {
        var result = new Set(); // 使用 Set 来存储唯一值

        data.forEach(item => {
            filters.forEach(filterItem => {
                var {name, value, type, operator} = filterItem,
                    isExactMatch = operator === 'exactMatch',
                    isValue = item[name] === value,
                    isType = (typeof item[name]) === type;

                // 根据是否开启精确匹配或模糊匹配来判断
                if (item[name] === 'string') {
                    if (isExactMatch) {
                        isValue = item[name] === value; // 精确匹配
                    } else {
                        isValue = typeof item[name] === 'string' && item[name].includes(value); // 模糊匹配
                    }
                }


                if (['number', 'boolean'].includes(item[name])) {
                    isValue = item[name] === value; // 精确匹配
                }

                if (isValue && isType) {
                    result.add(JSON.stringify(item)); // 使用 JSON.stringify 保证对象唯一性
                }
            })
        })

        // 将 Set 转换回数组并解析 JSON 字符串
        return Array.from(result).map(item => JSON.parse(item));
    },*/

    // 创建计价策略
    createPricePartConfigFn: function (attributeVersionId, callBack) {
        var controller = this;
        Ext.create('Ext.window.Window', {
            itemId: "descriptionDto",
            title: i18n.getKey('创建计价策略'),
            width: 400,
            layout: 'fit',
            modal: true,
            constrain: true,
            items: [
                {
                    xtype: 'form',
                    itemId: 'form',
                    layout: 'hbox',
                    items: [
                        {
                            xtype: 'combo',
                            itemId: 'currency',
                            name: 'currency',
                            fieldLabel: i18n.getKey('货币'),
                            margin: '5 25 5 25',
                            editable: false,
                            store: Ext.create('CGP.currency.store.Currency', {
                                params: {
                                    filter: Ext.JSON.encode([{
                                        name: 'website.id',
                                        type: 'number',
                                        value: 11
                                    }])
                                }
                            }),
                            displayField: 'title',
                            valueField: 'code',
                            allowBlank: false,
                            value: 'USD'
                        },
                    ]
                },
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            form = win.getComponent('form'),
                            value = form.getValues(),
                            newValue = {
                                currency: value['currency'],
                                clazz: 'com.qpp.cgp.domain.pricing.newconfig.PriceConfigByAttrWithPart'
                            },
                            url = adminPath + 'api/productPriceConfigStrategys',
                            // 生成策略
                            strategyData = controller.editAttributeVersionQuery(url, newValue, false, attributeVersionId)

                        callBack && callBack(strategyData);
                        win.close();
                    }
                }
            }
        }).show()
    },

    // 获取绑定该BomId的所有最新非草稿View的Id
    getNextNotDraftViewIds: function (bomConfigId) {
        var controller = this,
            url = adminPath + `api/productConfigViews/bomConfigIds?bomConfigIds=${bomConfigId}`,
            data = controller.getQuery(url),
            viewIds = [];

        data.forEach(item => {
            if (item['status'] !== 1) {//仅获取非草稿状态
                viewIds.push(item['id']);
            }
        })

        return viewIds;
    },

    // 获取关联viewId的所有MVT
    getViewIdsAllMVT: function (viewIds) {
        var controller = this,
            result = [];

        viewIds?.forEach(viewId => {
            var url = adminPath + `api/materialMvts/productConfigView/${viewId}/getAllMvt`,
                mvtData = controller.getQuery(url);

            result = Ext.Array.merge(result, mvtData);
        })

        return result;
    },

    // 数组对象去重
    deduplicateByKey: function (array, key) {
        const uniqueMap = new Map();
        const duplicateIdSet = new Set();
        const result = [];

        array.forEach(item => {
            const keyValue = item[key];
            if (!uniqueMap.has(keyValue)) {
                uniqueMap.set(keyValue, item);
                result.push(item);
            } else {
                duplicateIdSet.add(item[key]);
            }
        });

        return {
            uniqueArray: result,
            duplicateIds: Array.from(duplicateIdSet)
        };
    },

    // 创建grid窗口
    createSelectedMVTGridWindow: function (store, materialPath, callBack) {
        var controller = this,
            storeData = Ext.clone(store.proxy.data);

        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey('选择_MVT'),
            width: 1000,
            height: 700,
            items: [
                {
                    xtype: 'searchcontainer',
                    name: 'searchcontainer',
                    itemId: 'searchcontainer',
                    filterCfg: {
                        header: false,
                        layout: {
                            type: 'table',
                            columns: 3
                        },
                        defaults: {
                            isLike: false
                        },
                        items: [
                            {
                                xtype: 'textfield',
                                name: '_id',
                                fieldLabel: i18n.getKey('id'),
                                itemId: '_id',
                                isLike: false
                            },
                            {
                                xtype: 'textfield',
                                name: 'name',
                                fieldLabel: i18n.getKey('name'),
                                itemId: 'name',
                                isLike: false

                            },
                            {
                                xtype: 'textfield',
                                name: 'code',
                                fieldLabel: i18n.getKey('code'),
                                itemId: 'code',
                                vtype: 'code',
                                isLike: false
                            },
                            {
                                xtype: 'textfield',
                                name: 'materialPath',
                                itemId: 'materialPath',
                                fieldLabel: i18n.getKey('materialPath'),
                                hidden: true,
                                isLike: false,
                                value: materialPath
                            },
                            {
                                xtype: 'combo',
                                fieldLabel: i18n.getKey('类型'),
                                valueField: 'value',
                                displayField: 'display',
                                itemId: 'clazz',
                                name: 'clazz',
                                isLike: false,
                                editable: false,
                                store: {
                                    xtype: 'store',
                                    fields: [{
                                        name: 'value',
                                        type: 'string'
                                    }, {
                                        name: 'display',
                                        type: 'string'
                                    }],
                                    data: [
                                        {
                                            display: 'PMVT',
                                            value: 'com.qpp.cgp.domain.bom.ProductMaterialViewType'
                                        },
                                        {
                                            display: 'SMVT',
                                            value: 'com.qpp.cgp.domain.simplifyBom.SimplifyMaterialViewType'
                                        },
                                        {
                                            display: 'MMVT',
                                            value: 'com.qpp.cgp.domain.bom.MaterialMvt'
                                        },
                                    ]
                                },
                            }
                        ],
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
                    },
                    gridCfg: {
                        editAction: false,
                        deleteAction: false,
                        store: store,
                        selModel: {mode: 'SINGLE'},
                        columnDefaults: {
                            tdCls: 'vertical-middle',
                            align: 'center',
                            renderer: function (value, metadata, record) {
                                metadata.tdAttr = 'data-qtip ="' + value + '"';
                                return value
                            }
                        },
                        editActionHandler: function (grid, rowIndex, colIndex) {

                        },
                        deleteActionHandler: function (view, colInde, rowInde, el, event, record, dom) {

                        },
                        tbar: {
                            hidden: true
                        },
                        columns: [
                            {
                                dataIndex: '_id',
                                text: i18n.getKey('id'),
                            },
                            {
                                dataIndex: 'name',
                                text: i18n.getKey('name'),
                                flex: 1
                            },
                            {
                                dataIndex: 'code',
                                text: i18n.getKey('code'),
                                flex: 1
                            },
                            {
                                dataIndex: 'clazz',
                                text: i18n.getKey('type'),
                                renderer: function (value) {
                                    if (value === 'com.qpp.cgp.domain.bom.ProductMaterialViewType') {
                                        return 'PMVT';
                                    } else if (value === 'com.qpp.cgp.domain.simplifyBom.SimplifyMaterialViewType') {
                                        return 'SMVT';
                                    } else if (value === 'com.qpp.cgp.domain.bom.MaterialMvt') {
                                        return 'MMVT';
                                    }
                                }
                            },
                            {
                                dataIndex: 'materialPath',
                                text: i18n.getKey('materialPath'),
                                flex: 1
                            },
                            {
                                xtype: 'componentcolumn',
                                dataIndex: 'materialViewType',
                                text: i18n.getKey('materialViewType'),
                                flex: 1,
                                minWidth: 200,
                                renderer: function (value, metadata, record) {
                                    var name = '';
                                    if (!Ext.isEmpty(value['name'])) {
                                        name = value['name'];
                                    }
                                    var description = '';
                                    if (!Ext.isEmpty(value['description'])) {
                                        description = value['description'];
                                    }
                                    var mvtId = record.raw.materialViewType._id;
                                    return {
                                        xtype: 'container',
                                        items: [
                                            {
                                                xtype: 'displayfield',
                                                value: i18n.getKey('id') + '：' + '<a href="#" class="click-materialViewType">' + '(' + mvtId + ')' + '</a>'
                                                    + '<br>' + i18n.getKey('name') + '：' + name
                                                    + '<br>' + i18n.getKey('description') + '：' + description,
                                                listeners: {
                                                    render: function (display) {
                                                        var a = display.el.dom.getElementsByClassName('click-materialViewType')[0]; //获取到该html元素下的a元素
                                                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                                                        ela.on("click", function (event) {
                                                            JSOpen({
                                                                id: 'materialviewtypepage',
                                                                url: path + 'partials/materialviewtype/main.html?materialViewTypeId=' + mvtId,
                                                                title: i18n.getKey('materialViewType'),
                                                                refresh: true
                                                            })
                                                        }, false);
                                                    }
                                                }
                                            }
                                        ]
                                    }
                                }
                            }
                        ]
                    },
                    listeners: {
                        afterrender: function (comp) {
                            var filterComp = comp.getComponent('filter'),
                                fieldContainer = filterComp.getComponent('fieldContainer'),
                                searchButton = fieldContainer.getComponent('searchButton');

                            filterComp.searchActionHandler.call(searchButton);
                        }
                    },
                }
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            searchcontainer = win.getComponent('searchcontainer'),
                            selected = searchcontainer.grid.getSelectionModel().getSelection();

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

    //生成物料工艺项编号
    getMaterialCraftMappingsItemId: function (sourceMaterialPath, targetMaterialPath, index) {
        var controller = this;
        return `${sourceMaterialPath}_${targetMaterialPath}_${index}`;
    },

    // 获取物料工艺项
    getMaterialCraftMappingsItem: function (data) {
        if(data){
            var controller = this,
                materialCraftMappings = data['materialCraftMappings'];

            // 预设Id
            materialCraftMappings.map((item, index) => {
                var {description, sourceMaterialPath, targetMaterialPath} = item;
                item['_id'] = controller.getMaterialCraftMappingsItemId(sourceMaterialPath, targetMaterialPath, index);
                item['index'] = index;
            });
        }

        return data;
    },

    // 获取  物料工艺映射配置数据
    getDesignMethodConfigData: function (productConfigBomId) {
        var controller = this,
            result = null,
            url = adminPath + 'api/designMethodConfig?page=1&limit=1000&filter=' + Ext.JSON.encode([
                {
                    name: 'productConfigBomId',
                    value: +productConfigBomId,
                    type: 'number'
                }
            ]),
            data = controller.getQuery(url);

        if (data?.length) {
            result = controller.getMaterialCraftMappingsItem(data[0]);
        }

        return result;
    },

    // 获取 物料工艺映射配置数据V2
    getDesignMethodConfigDataV2: function (designConfigId) {
        var controller = this,
            url = adminPath + `api/designMethodConfig/${designConfigId}`,
            data = controller.getQuery(url);

        if (!!data) {
            data = controller.getMaterialCraftMappingsItem(data);
        }

        return data;
    },

    // 编辑  物料工艺映射配置数据
    editMaterialCraftMappingsData: function (designConfigId, editId, editData, callBack, msg) {
        var controller = this,
            originData = controller.getDesignMethodConfigDataV2(designConfigId),
            designMethodConfigId = originData?._id,
            materialCraftMappingsData = originData?.materialCraftMappings || [],
            url = adminPath + `api/designMethodConfig/${designMethodConfigId}`,
            newMaterialCraftMappings = [],
            result = Ext.clone(originData);

        // 编辑
        if (editId) {
            materialCraftMappingsData.forEach(item => {
                // 找到需要替换的对象
                if (item['_id'] === editId) {
                    newMaterialCraftMappings.push(editData);
                } else {
                    newMaterialCraftMappings.push(item);
                }
            })
        } else { //新建
            newMaterialCraftMappings = result['materialCraftMappings'];
            newMaterialCraftMappings.push(editData);
        }

        result['materialCraftMappings'] = newMaterialCraftMappings;

        controller.asyncEditQuery(url, result, true, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);

                if (responseText.success) {
                    callBack && callBack(editData);
                }
            }
        }, msg)
    },

    // 删除  物料工艺映射配置数据
    deleteMaterialCraftMappingsData: function (designConfigId, deleteIds, callBack) {
        var controller = this,
            originData = controller.getDesignMethodConfigDataV2(designConfigId),
            designMethodConfigId = originData?._id,
            materialCraftMappingsData = originData?.materialCraftMappings || [],
            url = adminPath + `api/designMethodConfig/${designMethodConfigId}`,
            newMaterialCraftMappings = [],
            result = Ext.clone(originData);

        materialCraftMappingsData.forEach(item => {
            // 排除需要删除的对象
            if (!deleteIds.includes(item['_id'])) {
                newMaterialCraftMappings.push(item);
            }
        })

        result['materialCraftMappings'] = newMaterialCraftMappings;

        controller.asyncEditQuery(url, result, true, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    callBack && callBack(responseText.data);
                }
            }
        })
    },

    // 创建  设计方法配置
    createDesignMethodConfig: function (productConfigBomId, callBack) {
        var controller = this,
            url = adminPath + 'api/designMethodConfig',
            result = {
                "clazz": "com.qpp.cgp.domain.craft.config.DesignMethodConfig",
                "productConfigBomId": productConfigBomId,
                "description": "开发测试",
                "materialCraftMappings": []
            };

        controller.asyncEditQuery(url, result, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    callBack && callBack(responseText.data);
                }
            }
        }, true)
    }
})