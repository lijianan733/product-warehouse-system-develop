/**
 * @author nan
 * @date 2025/7/22
 * @description TODO
 */
Ext.Loader.syncRequire([
    'CGP.common.conditionv2.view.KeyToConditionGrid'
])
Ext.define('CGP.product.view.productconfig.productdesignconfig.view.randomCardVerifyConfig.controller.Controller', {
    compGather: [
        // 容器类
        'Ext.ux.form.field.CreateTitleItem',        //标题项
        'Ext.ux.form.field.CreateNextStepWindow',   //window下一步功能

        // 特殊数据类
        'Ext.ux.form.field.MinMaxField',            //范围输入框
        'Ext.ux.form.field.CreateChangeCombo',      //combo切换模板功能

        // 样式类
        'Ext.ux.form.field.CreateLoadingComp',      //拉取中组件

        // gridColumn类
        'Ext.ux.grid.column.DiyDateColumn',         //自动转时间格式      diy_date_column
        'Ext.ux.grid.column.ImageColumn',           //图片预览           imagecolumn
        'Ext.ux.grid.column.InputAndBtnColumn'      //表格内输入框和按钮   input_and_btn_column

    ],
    functionGather: [
        // 请求类
        'JSGetQuery(url,callBack,otherConfig)',                                        //GET请求
        'JSDeleteQuery(url,callBack,otherConfig)',                                     //Delete请求
        'JSAsyncEditQuery(url, jsonData, isEdit, callBack, hideMsg, otherConfig)',     //PUT/POST请求

        // 数据处理类
        'JSGetFilteredValues(filters, data)',                                          //搜索框数据格式过滤 (数组对象)
        'JSRecursiveSearch(data, entryKey, filterParams)',                             //搜索框数据格式过滤 (tree对象)
        'JSDeduplicateByKey(array, key, options = {deep,keep})',                       //对象去重
        'JSGetTakeTime(startTime, endTime)',                                           //计算用时
        'JSDeleteMemoryStoreSelectData(grid, key, callBack)',                          //删除本地store选中数据

        // 信息传递类
        'JSPostIframeDataFn(data)',                                                    //向iframe外发送数据
        'JSGetIframeInfoFn(overMessage, callBack, overTime)',                          //接收iframe信息

        // 数据类
        'JSGetProductConfigAttribute(productId, attributeVersionId, isFilterSku)',      //获取product配置属性

        // 特定位置封装重写类
        'JSSearchActionHandlerMemory(btn, storeData)',                                  //本地重写搜索
        'JSDelectActionHandlerMemory(store, selected, key)',                            //本地重写删除
        'JSGetQueryAllData(url, filterParams, callBack, otherConfig)',                  //获取所有数据 (应用场景: 本地库数据获取)
        'JSDelectActionHandler(url, store, selected, key, callBack)',                   //删除数据    (应用场景: 单/批量 删除请求)
        'JSCreateOrEditPageRefresh(originUrl, data, key, configId, callBack)',          //创建后转编辑 (应用场景: 创建后为url赋值id转为编辑)
    ],

    //获取url
    getUrl: function (author, params) {
        const id = params?.id,
            urlGather = {
                mainUrl: 'api/colors',
                addPart: 'addPart',
                deletePart: 'deletePart',
                selectPart: 'selectPart/' + id,
                deletePartGrid: 'deletePartGrid/' + id
            }

        return adminPath + urlGather[author];
    },

    /**
     * 创建gridWindow
     * @param store
     * @param callBack
     * @param loadUrl
     * @returns {Ext.window.Window}
     */
    create__GridWindow: function (store, loadUrl, callBack) {
        var controller = this,
            proxy = store.proxy,
            {type, data, url} = proxy,
            isShowDeleteAction = true,
            isMemory = ['pagingmemory', 'memory'].includes(type);

        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey('__'),
            width: 1000,
            height: 600,
            items: [
                {
                    xtype: 'searchcontainer',
                    name: 'searchcontainer',
                    itemId: 'searchcontainer',
                    filterCfg: {
                        minHeight: 60,
                        header: false,
                        layout: {
                            type: 'table',
                            columns: 3
                        },
                        defaults: {
                            isLike: true
                        },
                        searchActionHandler: function (btn) { //重写本地查询
                            var form = btn.ownerCt.ownerCt,
                                searchcontainer = form.ownerCt,
                                store = searchcontainer.grid.store;

                            if (isMemory) {
                                JSSearchActionHandlerMemory(btn, data);
                            } else {
                                if (form.isValid()) {
                                    store.loadPage(1);
                                }
                            }
                        },
                        items: [
                            {
                                xtype: 'numberfield',
                                hideTrigger: true,
                                name: 'id',
                                itemId: 'id',
                                fieldLabel: i18n.getKey('id'),
                            },
                            {
                                xtype: 'textfield',
                                name: 'title',
                                itemId: 'title',
                                fieldLabel: i18n.getKey('title'),
                            },
                            {
                                xtype: 'textfield',
                                name: 'code',
                                itemId: 'code',
                                fieldLabel: i18n.getKey('displayName'),
                            },
                        ]
                    },
                    gridCfg: {
                        pagingBar: false,
                        editAction: true,
                        deleteAction: isShowDeleteAction,
                        store: store,
                        columnDefaults: {
                            tdCls: 'vertical-middle',
                            align: 'center',
                            renderer: function (value, metadata, record) {
                                metadata.tdAttr = 'data-qtip ="' + value + '"';
                                return value
                            }
                        },
                        editActionHandler: function (grid, rowIndex, colIndex, el, event, record, dom) {

                        },
                        deleteActionHandler: function (view, colIndex, rowIndex, el, event, record, dom) {
                            var grid = view.ownerCt,
                                store = grid.store;

                            if (isMemory) {
                                JSDelectActionHandlerMemory(store, [record], 'id');
                            } else {
                                JSDelectActionHandler(url, store, [record], 'id', function () {
                                    console.log('删除成功!');
                                });
                            }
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
                                    var grid = btn.ownerCt.ownerCt,
                                        store = grid.store,
                                        selected = grid.getSelectionModel().getSelection();

                                    if (isMemory) {
                                        JSDelectActionHandlerMemory(store, selected, 'id');
                                    } else {
                                        JSDelectActionHandler(url, store, selected, 'id', function () {
                                            console.log('删除成功!');
                                        });
                                    }
                                }
                            }
                        ],
                        columns: [
                            {
                                text: i18n.getKey('id'),
                                dataIndex: 'id',
                                width: 180,
                                tdCls: 'vertical-middle',
                                sortable: true
                            },
                            {
                                text: i18n.getKey('title'),
                                dataIndex: 'title',
                                width: 180,
                            },
                            {
                                text: i18n.getKey('displayName'),
                                dataIndex: 'displayName',
                                flex: 1,
                            },
                        ],
                        bbar: {
                            xtype: 'pagingtoolbar',
                            store: store,
                            memoryLoad: function () {
                                // 如果有loadUrl便请求数据 没有就用本地数据
                                var queryData = loadUrl ? JSGetQueryAllData(loadUrl) : data;

                                JSSetLoading(true);
                                setTimeout(() => {
                                    JSSetLoading(false);

                                    if (!isShowDeleteAction) {  //存在本地删除功能时不开启本地刷新
                                        store.proxy.data = queryData;
                                        store.load();
                                    }
                                }, 1000);
                            },
                            doLoad: function () {
                                var me = this,
                                    current = me.store.currentPage;

                                if (me.fireEvent('beforechange', me, current) !== false) {
                                    me.store.loadPage(current);
                                }
                            },
                            doRefresh: function () { //本地刷新
                                var me = this;

                                isMemory ? me.memoryLoad() : me.doLoad();

                            },
                            displayInfo: true, // 是否 ? 示， 分 ? 信息
                            displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                            emptyMsg: i18n.getKey('noData')
                        }
                    }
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
                            callBack && callBack(win, selected);
                        } else {
                            Ext.Msg.alert('提示', '请至少选择一条数据!');
                        }
                    }
                }
            },
        }).show();
    },

    /**
     * 创建查看条件窗口
     * @param data
     * @param key
     * @param callBack
     * @returns {Ext.Component}
     */
    createCheckConditionFormWindow: function (data, key, callBack) {
        var controller = this,
            isEdit = !!data,
            id = isEdit ? data[key] : '',
            contextStore = controller.getConditionContextStore();

        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey('查看_条件'),
            width: 800,
            height: 400,
            items: [
                {
                    xtype: 'errorstrickform',
                    itemId: 'form',
                    defaults: {
                        allowBank: true,
                        isFilterComp: false,
                    },
                    layout: 'fit',
                    diyGetValue: function () {
                        var me = this,
                            result = {},
                            items = me.items.items;

                        items.forEach(item => {
                            var {name, isFilterComp} = item;

                            if (!isFilterComp) {
                                result[name] = item.diyGetValue ? item.diyGetValue() : item.getValue();
                            }
                        })

                        return result;
                    },
                    diySetValue: function (data) {
                        var me = this,
                            items = me.items.items;

                        items.forEach(item => {
                            var {name, isFilterComp} = item;

                            if (!isFilterComp) {
                                item.diySetValue ? item.diySetValue(data[name]) : item.setValue(data[name]);
                            }
                        })
                    },
                    items: [
                        {
                            xtype: 'key_to_condition_grid',
                            name: 'conditionDTO',
                            itemId: 'conditionDTO',
                            allowBlank: false,
                            returnType: 'ExpressionDto',
                            readOnly: true,
                            defaultReturnValue: {
                                "clazz": "IfCondition",
                                "statement": {
                                    "clazz": "ReturnStructure",
                                    "value": {
                                        "clazz": "ConstantValue",
                                        "valueType": "Boolean",
                                        "value": true
                                    }
                                },
                                "condition": null
                            },
                            winConfig: {
                                formConfig: {
                                    selectType: 'NON',
                                    valueType: 'Boolean',
                                    outputValueFieldConfig: {
                                        initBaseConfig: {
                                            clazzReadOnly: false,
                                            defaultClass: 'ConstantValue',//ConstantValue,ProductAttributeValue,ContextPathValue,CalculationValue，
                                            defaultValueType: 'Boolean',
                                            valueTypeReadOnly: true,
                                        },
                                    },//输出值的组件配置
                                }
                            },
                            contextStore: contextStore,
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
                            formData = form.diyGetValue();

                        if (form.isValid()) {
                            console.log(formData);
                            callBack && callBack(win, formData);
                        }
                    }
                },
                cancelBtnCfg: {
                    hidden: true,
                }
            },
        }).show();
    },

    // 获取条件上下文
    getConditionContextStore: function () {
        var productId = JSGetQueryString('productId'),
            contextData = JSBuildProductContentData(productId, 'args.context'),
            contextStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
                storeId: 'contextStore',
                data: contextData
            });

        return contextStore;
    }
})
