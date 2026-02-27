/**
 * @Description:该组件在有jobConfigId时显示
 * @author nan
 * @date 2023/8/16
 */
Ext.Loader.syncRequire([
    'CGP.compose.jobconfig.view.jobimpressionconfig.view.component.OutPanel'
])
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.component.ElementOverlapField", {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: 'widget.element_overlap_field',
    defaults: {},
    layout: {
        type: 'hbox',
    },
    jobConfigId: null,
    contextAttributeStore: null,
    items: [{
        xtype: 'button',
        itemId: 'editBtn',
        flex: 1,
        text: i18n.getKey('编辑'),
        handler: function (btn) {
            btn.ownerCt.showEditWin();
        },
    }],
    initData: null,//存放数据
    diyGetValue: function () {
        const me = this;
        var initData = me.initData;
        if (initData.graphData) {
            //有界面DTO数据才进行修改
            var result = me.initData = me.buildDomain(initData);
            console.log(result);
            return result;
        }
    },
    getValue: function () {
        return this.diyGetValue();
    },
    setValue: function (data) {
        this.diySetValue(data);
    },
    diySetValue: function (data) {
        var me = this;
        me.initData = data;
    },
    /**
     * 转换数据
     * @param contextData
     * @returns {{rotateExpression, bottomOverlapExpression, leftOverlapExpression, topOverlapExpression, rightOverlapExpression, graphData: {rotateExpression, bottomOverlapExpression, leftOverlapExpression, topOverlapExpression, rightOverlapExpression, graphData}}}
     */
    buildDomain: function (initData) {
        var me = this,
            graphData = initData.graphData,
            modeType = graphData.modeType,
            newData = {},
            array = ['bottom', 'top', 'left', 'right', 'rotate'];

        function getCalculateInfo(key) {
            // 判断配置模式
            var modeTypeGather = {
                simple: function () {
                    var info = graphData[key];
                    // 判断值类型
                    var infoGather = {
                        fitValue: function () {
                            return info.value;
                        },
                        percentageValue: function () {
                            //如果是水平，就拿width, 如果是垂直，就拿height
                            if (Ext.Array.contains(['bottom', 'top'], key)) {
                                return `args.context.pageInfo["height"]*${info.value * 0.01};`;
                            } else if (Ext.Array.contains(['left', 'right'], key)) {
                                return `args.context.pageInfo["width"]*${info.value * 0.01};`;
                            }
                        }
                    };
                    var str = infoGather[info.type]();
                    if (str) {
                        return {
                            "clazz": "com.qpp.cgp.expression.Expression",
                            "expression": `function expression(args){ return ${infoGather[info.type]()} }`,
                            "expressionEngine": "JavaScript",
                            "resultType": "Number"
                        }
                    } else {
                        return null;
                    }
                },
                complex: function () {
                    var keyValueMap = graphData.keyValueMap,
                        result = null;

                    function buildKeyValues(params) {
                        var conditionController = Ext.create('CGP.common.condition.controller.Controller');
                        conditionController.contentAttributeStore = Ext.StoreManager.get('contentAttributeStore');
                        return conditionController.builderExpression(params.mappingRules, params.valueType);
                    }

                    keyValueMap.forEach(item => {
                        if (item.key === key) {
                            var params = {
                                mappingRules: item.value,
                                valueType: 'Number'
                            }
                            result = buildKeyValues(params)?.expression;
                        }
                    })
                    return result;
                }
            }
            return modeTypeGather[modeType]();
        }

        // 得出各项的值并以键值对的方式储存
        array.forEach(item => newData[item] = getCalculateInfo(item));
        return {
            graphData: graphData,
            rotateExpression: newData['rotate'],
            topOverlapExpression: newData['top'],
            bottomOverlapExpression: newData['bottom'],
            leftOverlapExpression: newData['left'],
            rightOverlapExpression: newData['right'],
        }
    },
    /**
     * 构建上下文数据源
     */
    buildContentData: function () {
        var jobConfigId = JSGetQueryString('jobConfigId');
        var contentData = [],
            contextData = null,
            url = composingPath + 'api/jobConfigs/' + jobConfigId + '/impression/gridLayout/overlap/context';
        JSAjaxRequest(url, 'GET', false, null, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    contextData = responseText.data;
                }
            }
        }, false);

        // 将多层级的数据平铺
        function flattenObject(obj, prefix) {
            let flattened = {};
            for (let key in obj) {
                if (obj.hasOwnProperty(key)) {
                    let value = obj[key];
                    let newPrefix = prefix !== '' ? prefix + '.' + key : key;
                    let newPrefix2 = prefix !== '' ? prefix + '_' + key : key;
                    if (typeof value === 'object' && value !== null) {
                        if (Array.isArray(value)) {
                            flattened[newPrefix] = newPrefix;
                        } else {
                            let nestedFlattened = flattenObject(value, newPrefix);
                            flattened = {
                                ...flattened,
                                ...nestedFlattened
                            };
                        }
                    } else {
                        // 去除args.context.前缀
                        flattened[newPrefix2.replace(new RegExp('args.context.', 'g'), '')] = prefix !== '' ? prefix : newPrefix;
                    }
                }
            }
            return flattened;
        }

        const newResult = flattenObject(contextData, 'args.context');
        // 构造上下文
        for (let key in newResult) {
            function pageInfo_sortOrder(sortOrder) {
                const lastIndex = sortOrder.lastIndexOf('_');
                if (lastIndex !== -1) {
                    return sortOrder.substring(lastIndex + 1);
                } else {
                    // 如果没有找到下划线，则返回原始的sortOrder
                    return sortOrder;
                }
            }

            contentData.push({
                id: key, //JSGetUUID()
                key: pageInfo_sortOrder(key), //key
                valueType: 'Number', //默认number
                selectType: 'NON',//(默认'NON'),'SINGLE','MULTI'
                attrOptions: [],//[]
                required: false,//是否必要
                displayName: key,//显示名称
                path: newResult[key],//该属性在上下文中的路径  //args.context.page.width
                attribute: {} //{}
            });
        }
        return contentData;
    },
    showEditWin: function () {
        var me = this;
        var graphData = me.initData.graphData;
        var createContainer = function (itemId) {
            return {
                xtype: 'uxfieldcontainer',
                itemId: itemId,
                name: itemId,
                layout: 'hbox',
                defaults: {
                    xtype: 'textfield',
                },
                diyGetValue: function () {
                    const me = this,
                        items = me.items.items;
                    var result = {};
                    items.forEach(item => {
                        if (!item.hidden && item.isFilter) {
                            result = {
                                value: item.diyGetValue ? item.diyGetValue() : item.getValue(),
                                type: item.name
                            }
                        }
                    })
                    return result;
                },
                diySetValue: function (data) {
                    const me = this,
                        {value, type} = data,
                        switchBtn = me.getComponent('switch'),
                        typeComp = me.getComponent(type);

                    type === 'percentageValue' && switchBtn.handler(switchBtn);
                    typeComp.diySetValue ? typeComp.diySetValue(value) : typeComp.setValue(value);
                },
                items: [
                    {
                        xtype: 'numberfield',
                        itemId: 'fitValue',
                        name: 'fitValue',
                        minValue: 0,
                        flex: 1,
                        emptyText: '固定值',
                        isFilter: true,
                        hideTrigger: true,
                        fieldLabel: itemId + '(px)'
                    },
                    {
                        xtype: 'uxfieldcontainer',
                        itemId: 'percentageValue',
                        name: 'percentageValue',
                        hidden: true,
                        isFilter: true,
                        layout: 'hbox',
                        flex: 1,
                        defaults: {},
                        diyGetValue: function () {
                            const me = this,
                                valueComp = me.getComponent('value');
                            return valueComp.getValue();
                        },
                        diySetValue: function (data) {
                            const me = this,
                                valueComp = me.getComponent('value');
                            valueComp.setValue(data);
                        },
                        items: [
                            {
                                xtype: 'numberfield',
                                itemId: 'value',
                                flex: 1,
                                emptyText: '百分比',
                                hideTrigger: true,
                                minValue: 0,
                                fieldLabel: itemId + '(%)'
                            },
                        ]
                    },
                    {
                        xtype: 'button',
                        iconCls: 'icon_switch_type',
                        componentCls: "btnOnlyIcon",
                        itemId: 'switch',
                        name: 'switch',
                        isFilter: false,
                        recordClick: false, //记录点击
                        tooltip: '切换百分比',
                        width: 25,
                        handler: function (btn) {
                            const container = btn.ownerCt,
                                compName = ['fitValue', 'percentageValue'];
                            // 更换类型组件
                            compName.forEach(item => {
                                const comp = container.getComponent(item)
                                comp.setVisible(btn.recordClick);
                                comp.setDisabled(!btn.recordClick);
                                btn.recordClick = !btn.recordClick;
                            })
                            // 点击取反
                            btn.setTooltip(btn.recordClick ? '切换百分比' : '切换固定值');
                            btn.recordClick = !btn.recordClick;
                        }
                    }
                ]
            }
        };
        var array = [],
            containerGather = ['top', 'bottom', 'left', 'right'];
        // 批量创建容器
        var contextAttributeStore = me.contextAttributeStore;
        containerGather.forEach(item => array.push(createContainer(item)));
        Ext.create('Ext.window.Window', {
            title: i18n.getKey('编辑'),
            layout: 'card',
            modal: true,
            constrain: true,
            autoScroll: true,
            maximizable: true,
            minWidth: 550,
            elementOverLapField: me,
            diyGetValue: function () {
                const me = this,
                    items = me.items.items;
                var winResult = {};
                items.forEach(item => {
                    if (!item.hidden) {
                        winResult = item.diyGetValue ? item.diyGetValue() : item.getValue();
                    }
                });
                return winResult;
            },
            diySetValue: function (data) {
                const me = this,
                    items = me.items.items;
                items.forEach(item => {
                    if (item.itemId === data.modeType) {
                        item.diySetValue ? item.diySetValue(data) : item.setValue(data);
                    }
                });
            },
            isValid: function () {
                var me = this;
                var activePanel = me.getLayout().getActiveItem();
                return activePanel.isValid();
            },
            tbar: [
                {
                    xtype: 'radiogroup',
                    itemId: 'radiogroup',
                    columns: 2,  // 两列
                    vertical: false,  // 水平排列
                    width: '100%',
                    defaults: {
                        margin: '0 0 0 100',
                    },
                    items: [
                        {
                            boxLabel: '简单配置',
                            itemId: 'simple',
                            name: 'rb',
                            inputValue: 'simple',
                            checked: true
                        },
                        {
                            boxLabel: '复杂配置',
                            itemId: 'complex',
                            name: 'rb',
                            inputValue: 'complex',
                        }
                    ],
                    listeners: {
                        change: function (comp, newValue, oldValue) {
                            const win = comp.ownerCt.ownerCt;
                            var simple = win.getComponent('simple');
                            var complex = win.getComponent('complex');
                            if (newValue.rb == 'simple') {
                                win.getLayout().setActiveItem(simple);
                            } else if (newValue.rb == 'complex') {
                                win.getLayout().setActiveItem(complex);
                            }
                            win.center();
                        }
                    }
                }
            ],
            items: [
                {
                    xtype: 'errorstrickform',
                    itemId: 'simple',
                    layout: {
                        type: 'vbox',
                        align: 'center',
                        pack: 'center'
                    },
                    border: false,
                    fieldDefaults: {},
                    autoScroll: true,
                    defaults: {
                        xtype: 'textfield',
                        width: 450,
                        margin: '5 25'
                    },
                    diySetValue: function (data) {
                        const me = this,
                            win = me.ownerCt,
                            tbar = win.getDockedItems('toolbar[dock="top"]')[0],
                            radiogroup = tbar.getComponent('radiogroup'),
                            items = me.items.items;
                        radiogroup.setValue({rb: 'simple'});
                        items.forEach(item => item.diySetValue ? item.diySetValue(data[item.name]) : item.setValue(data[item.name]))
                    },
                    diyGetValue: function () {
                        const me = this,
                            items = me.items.items;
                        var result = {};
                        items.forEach(item => result[item.name] = item.diyGetValue ? item.diyGetValue() : item.getValue())
                        return Ext.Object.merge(result, {
                            modeType: 'simple',
                        });
                    },
                    items: Ext.Array.merge([
                        {
                            xtype: 'combo',
                            itemId: 'transformType',
                            name: 'transformType',
                            allowBlank: false,
                            editable: false,
                            store: Ext.create('Ext.data.Store', {
                                fields: ['key', 'value'],
                                data: [
                                    {
                                        key: '整体偏移',
                                        value: 'all'
                                    },
                                ]
                            }),
                            displayField: 'key',
                            valueField: 'value',
                            value: 'all',
                            fieldLabel: i18n.getKey('偏移方式')
                        },
                        {
                            xtype: 'container',
                            itemId: 'rotate',
                            name: 'rotate',
                            isFilter: true,
                            layout: 'hbox',
                            diyGetValue: function () {
                                const me = this,
                                    valueComp = me.getComponent('value');
                                return {
                                    value: valueComp.getValue(),
                                    type: 'fitValue'
                                };
                            },
                            diySetValue: function (data) {
                                const me = this,
                                    valueComp = me.getComponent('value');
                                valueComp.setValue(data.value);
                            },
                            items: [
                                {
                                    xtype: 'combo',
                                    itemId: 'value',
                                    flex: 1,
                                    emptyText: '旋转角度',
                                    fieldLabel: ('rotate'),
                                    editable: false,
                                    valueField: 'value',
                                    displayField: 'display',
                                    store: {
                                        xtype: 'store',
                                        fields: [
                                            'display', 'value'
                                        ],
                                        data: [
                                            {
                                                display: '90度',
                                                value: 90
                                            },
                                            {
                                                display: '-90度',
                                                value: -90
                                            }, {
                                                display: '180度',
                                                value: 180
                                            }
                                        ]
                                    }
                                },
                            ]
                        },
                    ], array)
                },
                {
                    xtype: 'outpanel',
                    itemId: 'complex',
                    name: 'complex',
                    width: 1000,
                    height: 500,
                    minWidth: 1000,
                    minHeight: 500,
                    contextAttributeStore: contextAttributeStore,
                    diySetValue: function (data) {
                        const me = this,
                            win = me.ownerCt,
                            tbar = win.getDockedItems('toolbar[dock="top"]')[0],
                            radiogroup = tbar.getComponent('radiogroup');
                        // 设置页面
                        radiogroup.setValue({rb: 'complex'});
                        me.setValue(data)
                    },
                    diyGetValue: function () {
                        const me = this;
                        return {
                            modeType: 'complex',
                            keyValueMap: me.getValue()
                        };
                    }
                }
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        const win = btn.ownerCt.ownerCt;
                        if (win.isValid()) {
                            win.elementOverLapField.initData.graphData = win.diyGetValue();
                            win.close();
                        }
                    }
                },
            },
            listeners: {
                afterrender: function () {
                    var win = this;
                    graphData ? win.diySetValue(graphData) : null;
                }
            }
        }).show()
    },
    initComponent: function () {
        var me = this;
        me.initData = {
            graphData: null,
            rotateExpression: null,
            topOverlapExpression: null,
            bottomOverlapExpression: null,
            leftOverlapExpression: null,
            rightOverlapExpression: null,
        };
        me.callParent();
        me.on('afterrender', function () {
            var jobConfigId = JSGetQueryString('jobConfigId');
            if (jobConfigId) {
                var contentData = me.buildContentData();
                me.contextAttributeStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
                    storeId: 'contentAttributeStore',
                    data: contentData,
                    proxy: {
                        type: 'memory',
                        reader: {
                            type: 'json',
                            idProperty: 'id'//处理没指定时，会自动加上id字段
                        },
                    },
                })
            } else {
                me.hide();
            }
        })
    }
})

