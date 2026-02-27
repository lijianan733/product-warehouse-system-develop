/**
 * @author xiu
 * @date 2025/9/26
 */
Ext.define('CGP.materialproducedayssetting.controller.Controller', {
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

        // 信息传递类
        'JSPostIframeDataFn(data)',                                                    //向iframe外发送数据
        'JSGetIframeInfoFn(overMessage, callBack, overTime)',                          //接收iframe信息

        // 数据类
        'JSGetProductConfigAttribute(productId, attributeVersionId, isFilterSku)'      //获取product配置属性

    ],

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

    // 创建form窗口
    createFormWindow: function (data, callBack) {
        var controller = this,
            id = data?.id,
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
                            formData = form.diyGetValue(),
                            result = {};


                        if (form.isValid()) {
                            console.log(formData);
                            JSAsyncEditQuery(url, result, isEdit, function (require, success, response) {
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
                        minHeight: 60,
                        layout: {
                            type: 'table',
                            columns: 3
                        },
                        defaults: {
                            isLike: false
                        },
                        /*searchActionHandler: function (btn) { //重写本地查询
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
                        },*/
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
                            JSAsyncEditQuery(url, result, false, function (require, success, response) {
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

    // 创建产品生产天数区间设置窗口
    createProduceBufferDaysSettingFormWindow: function (data, store, callBack) {
        var controller = this,
            isEdit = !!data?.id,
            editText = isEdit ? '编辑' : '新建',
            {qtyFrom, minDay} = controller.getStoreMaxValue(store, isEdit);

        return qtyFrom && Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey(`${editText}_生产天数区间配置`),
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
                            xtype: 'textfield',
                            name: 'id',
                            itemId: 'id',
                            hidden: true,
                            fieldLabel: i18n.getKey('id'),
                        },
                        {
                            xtype: 'minmaxfield',
                            name: 'qtySpace',
                            itemId: 'qtySpace',
                            fieldLabel: i18n.getKey('订单项购买总数量区间'),
                            isEnable: false,
                            minConfig: {
                                name: 'qtyFrom',
                                minValue: 1,
                                decimalPrecision: 0,
                                listeners: {
                                    afterrender: function (field) {
                                        field.setValue(qtyFrom);
                                    },
                                    change: function (field, newValue, oldValue) {
                                        var container = field.ownerCt,
                                            max = container.getComponent('max');

                                        max.setDisabled(!newValue);
                                        max.setMinValue(newValue);
                                        max.setValue(null);
                                    }
                                }
                            },
                            maxConfig: {
                                name: 'qtyTo',
                                decimalPrecision: 0,
                                allowBlank: true,
                                diySetValue: function (data) {
                                    var me = this;
                                    if (data) {
                                        me.setValue(data);
                                    }
                                },
                            }
                        },
                        {
                            xtype: 'minmaxfield',
                            name: 'daySpace',
                            itemId: 'daySpace',
                            fieldLabel: i18n.getKey('生产天数区间'),
                            isEnable: false,
                            tipInfo: '若需设置精确天数,可将最大最小值设置为同一天! 例: 13-13(表示13天)',
                            minConfig: {
                                name: 'minDay',
                                minValue: 1,
                                decimalPrecision: 0,
                                listeners: {
                                    afterrender: function (field) {
                                        field.setValue(minDay);
                                    },
                                    change: function (field, newValue, oldValue) {
                                        var container = field.ownerCt,
                                            max = container.getComponent('max');

                                        max.setDisabled(!newValue);
                                        max.setMinValue(newValue);
                                        max.setValue(null);
                                    }
                                }
                            },
                            maxConfig: {
                                name: 'maxDay',
                                decimalPrecision: 0,
                                allowBlank: false,
                                diySetValue: function (data) {
                                    var me = this;
                                    if (data) {
                                        me.setValue(data);
                                    }
                                },
                            }
                        },
                    ],
                    listeners: {
                        afterrender: function (comp) {
                            if (data) {
                                var {qtyFrom, qtyTo, minDay, maxDay, id} = data,
                                    newId = id,
                                    result = {
                                        id: newId,
                                        qtySpace: {
                                            qtyFrom: qtyFrom,
                                            qtyTo: qtyTo,
                                        },
                                        daySpace: {
                                            minDay: minDay,
                                            maxDay: maxDay,
                                        }
                                    }

                                comp.diySetValue(result);
                            }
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
                            result = controller.changeSetDataFormat(formData);

                        if (form.isValid()) {
                            callBack && callBack(result);
                            win.close();
                        }
                    }
                }
            },
        }).show();
    },

    //转换数据格式
    changeSetDataFormat: function (data) {
        var {daySpace, qtySpace} = data,
            {maxDay, minDay} = daySpace,
            {qtyFrom, qtyTo} = qtySpace,
            id = data['id'] || JSGetUUID();

        return {
            id,
            minDay,
            maxDay,
            qtyFrom,
            qtyTo,
        }
    },

    //获取store中的最大值
    getStoreMaxValue: function (store, isEdit) {
        var data = store?.proxy.data,
            qtyFromResult = 1,
            minDayResult = 1;

        // 修改的状态不进入计算
        if (!isEdit && data?.length) {
            var endValue = data[data.length - 1],
                {qtyTo, maxDay} = endValue;

            minDayResult = +maxDay + 1;
            if (qtyTo) {
                qtyFromResult = +qtyTo + 1;
            } else {
                Ext.Msg.alert('提示', '请完善最后一项的项数最大值!');
                return false
            }
        }

        return {
            qtyFrom: qtyFromResult,
            minDay: minDayResult
        };
    },

    // 创建查看产品生产天数区间grid窗口
    createCheckProduceBufferDaysSettingGridWindow: function (store, callBack) {
        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey('查看_产品生产天数区间'),
            width: 800,
            height: 400,
            items: [
                {
                    xtype: 'searchcontainer',
                    name: 'searchcontainer',
                    itemId: 'searchcontainer',
                    filterCfg: {
                        minHeight: 60,
                        hidden: true,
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
                        editAction: false,
                        deleteAction: false,
                        store: store,
                        selModel: {
                            selType: 'rowmodel',
                            checkOnly: true
                        },
                        columnDefaults: {
                            tdCls: 'vertical-middle',
                            align: 'center',
                            renderer: function (value, metadata, record) {
                                metadata.tdAttr = 'data-qtip ="' + value + '"';
                                return value
                            }
                        },
                        tbar: {
                            hidden: true,
                        },
                        columns: [
                            {
                                text: i18n.getKey('订单项购买总数量区间'),
                                flex: 1,
                                dataIndex: 'qtySpace',
                                sortable: false
                            },
                            {
                                text: i18n.getKey('生产天数区间'),
                                flex: 1,
                                dataIndex: 'daySpace',
                                sortable: false
                            },
                        ],
                    }
                }
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt;

                        callBack && callBack();
                        win.close();
                    }
                }
            },
        }).show();
    },

    //创建系统默认生产天数配置
    createSystemDefaultProductDaysConfigFormWindow: function (data, callBack) {
        var controller = this;

        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey(`编辑_系统默认生产天数`),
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
                            xtype: 'numberfield',
                            name: 'day',
                            itemId: 'day',
                            allowBlank: false,
                            minValue: 1,
                            decimalPrecision: 0,
                            fieldLabel: i18n.getKey('默认天数'),
                        },
                    ],
                    listeners: {
                        afterrender: function (comp) {
                            if (data) {
                                comp.diySetValue(data);
                            }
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
                            callBack && callBack(formData);
                            win.close();
                        }
                    }
                }
            },
        }).show();
    },


    // 获取对应物料已创建生产天数配置
    getMaterialProduceDaysSetting: function (materialId) {
        var url = adminPath + `api/materialProduceSetting/materials/${materialId}?page=1&limit=10000`,
            queryData = JSGetQuery(url);

        return queryData;
    },


    // 获取已使用生产基地Id集合
    getUsedManufactureCenterIds: function (materialId, configId) {
        var controller = this,
            materialData = controller.getMaterialProduceDaysSetting(materialId),
            filterData = materialData.filter(item => {
                return +item['_id'] !== +configId;
            }),
            newData = configId ? filterData : materialData,
            manufactureCenterExcludeIds = newData.map(item => {
                var {manufactureCenter} = item;

                return manufactureCenter?._id;
            });

        return manufactureCenterExcludeIds;
    },

    getMaterialProduceSetting: function (materialId) {
        var url = adminPath + `api/materialProduceSetting/materials/${materialId}`,
            queryData = JSGetQuery(url);

        return queryData;
    },

    setStoreLoad: function (materialId, store) {
        var controller = this,
            data = controller.getMaterialProduceSetting(materialId);

        store.proxy.data = data;
        store.load();
    },

})