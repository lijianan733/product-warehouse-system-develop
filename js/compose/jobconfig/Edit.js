/**
 * Created by nan on 2020/6/23.
 */
Ext.Loader.syncRequire([
    'Ext.ux.form.GridField',
    'CGP.compose.jobconfig.model.JobConfigModel',
    "CGP.compose.jobconfig.view.DiyExpressionFieldContainer",
    "CGP.compose.jobconfig.config.UsableConfigContext",
    'CGP.compose.pageconfigrttype.model.RtAttributeTreeModel',
    'CGP.common.field.RtAttributeTreeCombo'
]);
Ext.onReady(function () {
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit',
    });
    var controller = Ext.create('CGP.compose.jobconfig.controller.Controller');
    var localPageConfigStore = Ext.create('Ext.data.Store', {
        pageSize: 5,
        proxy: {
            type: 'pagingmemory'
        },
        fields: [
            '_id', 'name', 'format', 'clazz',
            {
                name: 'id',
                type: 'string',
                convert: function (value, record) {
                    return record.get('_id');
                }
            }
        ],
        data: []
    });
    var pageGroupConfigStore = Ext.create('Ext.data.Store', {
        fields: [
            {
                name: 'display',
                type: 'string'
            },
            {
                name: 'clazz',
                type: 'string'
            }
        ],
        data: [
            {
                display: '按同一订单分组',
                clazz: 'com.qpp.job.domain.config.page.SameOrderGroupConfig',
                key: null
            }, {
                display: '按同一订单项分组',
                clazz: 'com.qpp.job.domain.config.page.SameOrderGroupConfig',
                key: null
            },
            {
                display: '自定义分组规则',
                clazz: 'com.qpp.job.domain.config.page.KeyExpressionPageGroupConfig',
                key: null

            }
        ]
    });
    var pageFilterConfigStore = Ext.create('Ext.data.Store', {
        fields: [
            {
                name: 'display',
                type: 'string'
            },
            {
                name: 'clazz',
                type: 'string'
            },
            {
                name: 'key',
                type: 'object',
                useNull: true
            }
        ],
        data: [
            {
                display: '按订单过滤',
                clazz: 'com.qpp.job.domain.config.page.OrderPageFilterConfig',
                type: null
            }, {
                display: '自定义过滤规则',
                clazz: 'com.qpp.job.domain.config.page.ExpressionPageFilterConfig',
                type: null
            }
        ]
    });
    var subJobConfigStore = Ext.create('Ext.data.Store', {
        pageSize: 5,
        proxy: {
            type: 'pagingmemory'
        },
        fields: [
            {
                name: 'id',
                type: 'string',
                convert: function (value, record) {
                    return record.get('_id');
                }
            },
            {
                name: '_id',
                type: 'number'
            }, {
                name: 'name',
                type: 'string'
            }, {
                name: 'description',
                type: 'string'
            }, {
                name: 'isMixed',
                type: 'boolean',
                defaultValue: false
            }, {
                name: 'jobType',
                type: 'string'
            }
        ],
        data: []
    });
    var rtAttributeStore = Ext.create('CGP.compose.pageconfigrttype.store.RtAttributeTreeStore', {
        autoLoad: true,
        root: {
            _id: "root"
        },
    });
    var contextStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
        data: []
    })
    var createOrEdit = JSGetQueryString('id') ? 'edit' : 'create';
    var form = Ext.widget('errorstrickform', {
        autoScroll: true,
        isValidForItems: true,//是否校验时用getFields来获取所有field
        createOrEdit: 'create',
        tbar: {
            items: [
                {
                    xtype: 'button',
                    text: i18n.getKey('save'),
                    iconCls: 'icon_save',
                    handler: function (btn) {
                        var form = btn.ownerCt.ownerCt;
                        if (form.isValid()) {
                            var data = form.getValue();
                            controller.saveJobConfig(form, data);
                        }
                    }
                }
            ]
        },
        defaults: {
            padding: '3 10 3 40',
            allowBlank: false,
            width: 400
        },
        items: [
            {
                name: 'clazz',
                xtype: 'combo',
                editable: false,
                fieldLabel: i18n.getKey('clazz'),
                itemId: 'clazz',
                readOnly: createOrEdit == 'edit',
                fieldStyle: createOrEdit == 'edit' ? 'background-color:silver' : null,
                valueField: 'value',
                displayField: 'display',
                value: 'com.qpp.job.domain.config.SingleJobConfig',
                store: Ext.create('Ext.data.Store', {
                    fields: [
                        'value', 'display'
                    ],
                    data: [
                        {
                            value: 'com.qpp.job.domain.config.SingleJobConfig',
                            display: 'SingleJobConfig'
                        },
                        {
                            value: 'com.qpp.job.domain.config.CompositeJobConfig',
                            display: 'CompositeJobConfig'
                        }
                    ],
                }),
                mappings: {
                    'common': ['clazz', 'name', 'description', 'isMixed',
                        'pageGroupConfig', 'pageFilterConfig', 'jobLaunchTrigger'],
                    'com.qpp.job.domain.config.SingleJobConfig': ['context', 'pages', 'jobType'],
                    'com.qpp.job.domain.config.CompositeJobConfig': ['singleJobConfigs']
                },
                listeners: {
                    change: function (combo, newValue, oldValue) {
                        var form = combo.ownerCt;
                        var pages = form.getComponent('pages');
                        var singleJobConfigs = form.getComponent('singleJobConfigs');
                        var mappings = combo.mappings;
                        form.items.items.map(function (item) {
                            if (Ext.Array.contains(mappings['common'], item.itemId)) {

                            } else if (Ext.Array.contains(mappings[newValue], item.itemId)) {
                                item.show();
                                item.setDisabled(false);
                            } else {
                                item.hide();
                                item.setDisabled(true);
                            }
                        });
                        if (newValue == 'com.qpp.job.domain.config.SingleJobConfig') {
                            if (pages._grid) {
                                pages._grid.getView().refresh();
                            }
                        } else if (newValue == 'com.qpp.job.domain.config.CompositeJobConfig') {
                            if (singleJobConfigs._grid) {
                                singleJobConfigs._grid.getView().refresh();
                            }
                        }
                    }
                }
            },
            {
                name: 'name',
                xtype: 'textarea',
                maxHeight: 150,
                fieldLabel: i18n.getKey('name'),
                itemId: 'name'
            },
            {
                name: 'description',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('description'),
                itemId: 'description'
            },
            {
                name: 'jobType',
                xtype: 'combo',
                fieldLabel: i18n.getKey('job类型'),
                itemId: 'jobType',
                editable: true,
                displayField: 'display',
                valueField: 'value',
                store: Ext.create('Ext.data.Store', {
                    fields: [
                        'display', 'value'
                    ],
                    data: [
                        {
                            value: 'CMYK',
                            display: 'CMYK'
                        }, {
                            value: 'DIECUT',
                            display: 'DIECUT'
                        }, {
                            value: 'SCODIX',
                            display: 'SCODIX'
                        }, {
                            value: 'FOIL',
                            display: 'FOIL'
                        }, {
                            value: 'LASER',
                            display: 'LASER'
                        }, {
                            value: 'LED',
                            display: 'LED'
                        }, {
                            value: 'PREVIEW',
                            display: 'PREVIEW'
                        }, {
                            value: 'VIEW',
                            display: 'VIEW'
                        },
                        {
                            value: 'EMBROIDERY',
                            display: 'EMBROIDERY'
                        },
                        {
                            value: 'EMBOSSING',
                            display: 'EMBOSSING'
                        }, {
                            value: 'DEBOSSING',
                            display: 'DEBOSSING'
                        }, {
                            value: 'SPOT_UV',
                            display: 'SPOT_UV'
                        }
                    ]
                })
            },
            {
                name: 'context',
                xtype: 'uxtreecombohaspaging',
                fieldLabel: i18n.getKey('上下文'),
                matchFieldWidth: false,
                itemId: 'context',
                store: Ext.create('CGP.compose.jobconfigrttype.store.RtTypeTreeStore'),
                displayField: 'name',
                valueField: '_id',
                editable: false,
                haveReset: true,
                rootVisible: false,
                allowBlank: true,
                infoUrl: composingPath + 'api/pageConfigs/rtTypes/{id}',
                multiselect: false,
                gotoConfigHandler: function () {
                    var me = this;
                    var modelId = this.getSubmitValue();
                    JSOpen({
                        id: 'pageconfigrttypepage',
                        url: path + 'partials/compose/pageconfigrttype/main.html?rtType=' + modelId,
                        title: i18n.getKey('pageConfigRtType'),
                        refresh: true
                    })
                },
                diySetValue: function (data) {
                    var me = this;
                    if (!Ext.isEmpty(data)) {
                        me.setInitialValue([data._id]);
                    }
                },
                diyGetValue: function () {
                    var me = this;
                    var rtType = me.getValue();
                    if (rtType) {
                        return {
                            clazz: 'com.qpp.cgp.domain.bom.attribute.RtType',
                            _id: me.getValue()
                        }
                    } else {
                        return null;
                    }
                },
                defaultColumnConfig: {
                    text: i18n.getKey('id'),
                    width: 100,
                    dataIndex: '_id',

                },
                extraColumn: [
                    {
                        text: i18n.getKey('name'),
                        width: 250,
                        renderer: function (value, metadata, record) {
                            return record.get("name");
                        }
                    },
                ],
                listeners: {
                    expand: function (treeCombo) {
                        treeCombo.store.load()
                    },
                    change: function (field, newValue, oldValue) {
                        if (Ext.isEmpty(newValue)) {
                            rtAttributeStore.proxy.url = composingPath + 'api/pageConfigs/rtTypes/root/rtAttributeDefs';
                            rtAttributeStore.load();
                        } else {
                            rtAttributeStore.proxy.url = composingPath + 'api/pageConfigs/rtTypes/' + newValue + '/rtAttributeDefs';
                            rtAttributeStore.load();
                        }
                        //设置上下文store
                        if (Ext.isEmpty(newValue)) {
                            contextStore.loadData([]);
                        } else {
                            var specialUrl = composingPath + 'api/pageConfigs/rtTypes/' + newValue + '/rtAttributeDefs';
                            var contextData = JSBuildRtTypeContentData(newValue, null, null, null, null, specialUrl);
                            contextStore.loadData(contextData);
                        }
                        if (!Ext.isEmpty(oldValue)) {
                            Ext.Msg.alert('提醒', '修改上下文后，注意对混排配置中mixableKeys的影响');
                        }
                    }
                }
            },
            {
                name: 'pages',
                xtype: 'gridfield',
                fieldLabel: i18n.getKey('pages'),
                itemId: 'pages',
                allowBlank: true,//允许为空
                valueType: 'id',//规定了获取值的方式，id，idRef,默认
                valueSource: 'storeProxy',//从proxy中取值需配置该属性
                diySetValue: function (data) {//page的数据在另一个库里面
                    var me = this;
                    if (!Ext.isEmpty(data)) {
                        var pagesData = controller.getPageConfigs(data);
                        me.setSubmitValue(pagesData);
                    }
                },
                gridConfig: {
                    viewConfig: {
                        enableTextSelection: true
                    },
                    height: 200,
                    width: 500,
                    renderTo: JSGetUUID(),
                    allowBlank: true,
                    store: localPageConfigStore,
                    bbar: {
                        xtype: 'pagingtoolbar',
                        store: localPageConfigStore,
                        emptyMsg: i18n.getKey('noData')
                    },
                    columns: [
                        {
                            xtype: 'actioncolumn',
                            width: 40,
                            sortable: false,
                            resizable: false,
                            menuDisabled: true,
                            items: [
                                {
                                    iconCls: 'icon_remove icon_margin',
                                    itemId: 'actionremove',
                                    tooltip: 'Remove',
                                    handler: function (view, rowIndex, colIndex) {
                                        var store = view.getStore();
                                        var index = (store.currentPage - 1) * store.pageSize;
                                        store.proxy.data.splice(index + rowIndex, 1);
                                        store.load();
                                    }
                                }
                            ]
                        },
                        {
                            xtype: 'atagcolumn',
                            text: i18n.getKey('id'),
                            dataIndex: '_id',
                            width: 100,
                            clickHandler: function (value, metaData, record) {
                                JSOpen({
                                    id: 'pageconfigpage',
                                    url: path + 'partials/compose/pageconfig/main.html?_id=' + value,
                                    title: i18n.getKey('pageConfig'),
                                    refresh: true
                                });
                            }
                        },
                        {
                            text: i18n.getKey('name'),
                            dataIndex: 'name',
                            width: 200
                        }, {
                            text: 'page输出格式',
                            dataIndex: 'format',
                            flex: 1
                        }
                    ],
                    tbar: [
                        {
                            text: i18n.getKey('add'),
                            iconCls: 'icon_add',
                            handler: function (btn) {
                                var grid = btn.ownerCt.ownerCt;
                                var submitDate = grid.gridField.getSubmitValue();
                                controller.showAddPageConfigsWindow(submitDate, grid);
                            }
                        }
                    ]
                }
            },
            {
                name: 'singleJobConfigs',
                xtype: 'gridfield',
                hidden: true,
                disabled: true,
                fieldLabel: i18n.getKey('SingleJobConfig列表'),
                itemId: 'singleJobConfigs',
                valueType: 'id',
                gridConfig: {
                    width: 600,
                    height: 250,
                    renderTo: JSGetUUID(),
                    tbar: [{
                        xtype: 'button',
                        text: i18n.getKey('add'),
                        iconCls: 'icon_add',
                        handler: function (btn) {
                            var grid = btn.ownerCt.ownerCt;
                            var submitDate = grid.gridField.getSubmitValue();
                            controller.showAddJobConfigWindow(submitDate, grid);
                        }
                    }],
                    store: subJobConfigStore,
                    columns: [
                        {
                            xtype: 'actioncolumn',
                            itemId: 'actioncolumn',
                            width: 30,
                            menuDisabled: true,
                            items: [{
                                iconCls: 'icon_remove icon_margin',
                                itemId: 'actionremove',
                                tooltip: 'Remove',
                                handler: function (view, rowIndex, colIndex) {
                                    var store = view.getStore();
                                    store.proxy.data.splice(rowIndex, 1);
                                    store.load();
                                }
                            }]
                        },
                        {
                            text: i18n.getKey('id'),
                            width: 90,
                            dataIndex: '_id',
                            itemId: 'id',
                        },
                        {
                            text: i18n.getKey('name'),
                            dataIndex: 'name',
                            width: 100,
                            itemId: 'name'
                        },
                        {
                            text: i18n.getKey('description'),
                            dataIndex: 'description',
                            width: 165,
                            itemId: 'description'
                        },
                        {
                            text: i18n.getKey('jobType'),
                            dataIndex: 'jobType',
                            flex: 1,
                            itemId: 'jobType',
                            renderer: function (value, mate, record) {
                                return value;
                            }
                        }
                    ],
                    bbar: Ext.create('Ext.PagingToolbar', {
                        store: subJobConfigStore,
                        emptyMsg: i18n.getKey('noData')
                    }),
                }
            },
            {
                xtype: 'diyexpressionfieldcontainer',
                comboStore: pageGroupConfigStore,
                fieldLabel: i18n.getKey('page分组规则'),
                comboErrorTitle: i18n.getKey('page分组规则'),
                itemId: 'pageGroupConfig',
                name: 'pageGroupConfig',
                allowBlank: true,
                expressionFieldName: 'key',
                uxTextareaContextData: CGP.compose.jobconfig.config.UsableConfigContext.data,
                comboChangeHandler: function (combo, newValue, oldValue) {
                    var key = combo.ownerCt.getComponent('key')
                    if (newValue == 'com.qpp.job.domain.config.page.KeyExpressionPageGroupConfig') {
                        console.log(newValue);
                        key.show();
                        key.setDisabled(false);
                    } else {
                        key.hide();
                        key.setDisabled(true);
                    }
                }
            },
            {
                xtype: 'diyexpressionfieldcontainer',
                name: 'pageFilterConfig',
                fieldLabel: i18n.getKey('page过滤规则'),
                comboErrorTitle: i18n.getKey('page过滤规则'),
                itemId: 'pageFilterConfig',
                allowBlank: true,
                comboStore: pageFilterConfigStore,
                expressionFieldName: 'filter',
                uxTextareaContextData: CGP.compose.jobconfig.config.UsableConfigContext.data,
                comboChangeHandler: function (combo, newValue, oldValue) {
                    var filter = combo.ownerCt.getComponent('filter')
                    if (newValue == 'com.qpp.job.domain.config.page.ExpressionPageFilterConfig') {
                        console.log(newValue);
                        filter.show();
                        filter.setDisabled(false);
                    } else {
                        filter.hide();
                        filter.setDisabled(true);
                    }
                }
            },
            {
                xtype: 'splitbar',
                width: '100%',
                margin: 0,
                padding: '3 10 3 20',
                title: JSCreateFont('green', true, '混排配置', 14)
            },
            {//为false时，不需要启动时间
                xtype: 'checkbox',
                name: 'isMixed',
                itemId: 'isMixed',
                allowBlank: true,
                fieldLabel: i18n.getKey('是否混排'),
                tipInfo: '混排的条件：<br>'
                    + '1.只有同jobConfig 同pageConfig的产品生产的page可以混排<br>'
                    + '2.产品排版配置中关联jobConfig支持混排<br>'
                    + '3.page生产后,延时启动排版后在同一时间段内的page混排<br>'
                    + '4.大版配置中的选版表达式筛选出的是使用混排的大版',
                listeners: {
                    change: function (checkbox, newValue, oldValue) {
                        var form = checkbox.ownerCt;
                        var mixableScope = form.getComponent('mixableScope');
                        var mixableKeys = form.getComponent('mixableKeys');
                        var jobLaunchTrigger = form.getComponent('jobLaunchTrigger');
                        mixableScope.setVisible(newValue);
                        mixableKeys.setVisible(newValue);
                        jobLaunchTrigger.setVisible(newValue);
                        mixableScope.setDisabled(!newValue);
                        mixableKeys.setDisabled(!newValue);
                        jobLaunchTrigger.setDisabled(!newValue);
                    }
                }
            },
            {
                xtype: 'combo',
                fieldLabel: i18n.getKey('混排范围'),
                name: 'mixableScope',
                itemId: 'mixableScope',
                editable: false,
                allowBlank: false,
                hidden: true,
                disabled: true,
                displayField: 'display',
                haveReset: true,
                valueField: 'value',
                value: 'WITHIN_ORDER',
                store: {
                    xtype: 'store',
                    fields: [
                        'display', 'value'
                    ],
                    data: [
                        {
                            value: 'WITHIN_ORDER',
                            display: '订单内混排'
                        },
                        {
                            value: 'CROSS_ORDER',
                            display: '跨订单混排'
                        }
                    ]
                },
                listeners: {
                    /**
                     * 只有选了订单内混排
                     * 启动混排时间中的 OrderLaunchTrigger 才可以选
                     * @param field
                     * @param newValue
                     * @param oldValue
                     */
                    change: function (field, newValue, oldValue) {
                        var jobLaunchTrigger = field.ownerCt.getComponent('jobLaunchTrigger');
                        var clazz = jobLaunchTrigger.getComponent('clazz');
                        clazz.store.clearFilter();
                        clazz.store.filter(function (item) {
                            if (newValue == 'CROSS_ORDER' && item.get('value') == 'com.qpp.job.domain.config.launch.OrderLaunchTrigger') {
                                return false;
                            } else {
                                return true;
                            }
                        });
                        clazz.store.load();
                        if (clazz.getValue() == 'com.qpp.job.domain.config.launch.OrderLaunchTrigger') {
                            clazz.setValue();
                        }
                    }
                }
            },
            {
                xtype: 'gridfieldwithcrudv2',
                name: 'mixableKeys',
                itemId: 'mixableKeys',
                width: 600,
                hidden: true,
                disabled: true,
                fieldLabel: i18n.getKey('mixableKeys'),
                tipInfo: '指定一系列上下文key,只有满足所有指定key的值都一致的job混排;' +
                    '\n例如：指定长，宽，高,三个key，和获取对应key值方式，' +
                    '当有长宽高属性，且该属性的值一致的job,可以进行混排',
                minHeight: 100,
                allowBlank: true,
                identityField: 'key',//标识记录的唯一性字段，即校验只有存在一条该值数据
                gridConfig: {
                    store: {
                        xtype: 'store',
                        fields: [
                            'clazz', 'key', 'attribute', 'expression', 'expressionDTO'
                        ],
                        data: []
                    },
                    columns: [
                        {
                            text: '上下文key',
                            dataIndex: 'key',
                            renderer: function (value) {
                                return value;
                            }
                        },
                        {
                            xtype: 'atagcolumn',
                            text: 'key值',
                            flex: 1,
                            dataIndex: 'clazz',
                            getDisplayName: function (value, metaData, record) {
                                if (record.get('clazz') == 'com.qpp.job.domain.config.mix.key.AttributeKey') {
                                    return `指定为上下文属性${record.get('attribute')}的值`
                                } else if (record.get('clazz') == 'com.qpp.job.domain.config.mix.key.ExpressionKey') {
                                    return '<a href="#">自定义表达式</a>'
                                }
                            },
                            clickHandler: function (value, metadata, record) {
                                var expression = record.get('expression');
                                JSShowExpression(expression.expression, '模板表达式');
                            },
                        }
                    ],
                },
                winConfig: {
                    formConfig: {
                        defaults: {
                            width: 350,
                        },
                        layout: 'vbox',
                        items: [
                            {
                                xtype: 'combo',
                                name: 'clazz',
                                itemId: 'clazz',
                                fieldLabel: i18n.getKey('类型'),
                                editable: false,
                                allowBlank: false,
                                displayField: 'display',
                                valueField: 'value',
                                value: 'com.qpp.job.domain.config.mix.key.AttributeKey',
                                store: {
                                    xtype: 'store',
                                    fields: [
                                        'display', 'value'
                                    ],
                                    data: [
                                        {
                                            value: 'com.qpp.job.domain.config.mix.key.AttributeKey',
                                            display: '直接指定上下文值',
                                        },
                                        {
                                            value: 'com.qpp.job.domain.config.mix.key.ExpressionKey',
                                            display: '自定义表达式',
                                        }
                                    ]
                                },
                                listeners: {
                                    change: function (field, newValue, oldValue) {
                                        var path = field.ownerCt.getComponent('attribute');
                                        var expressionDTO = field.ownerCt.getComponent('expressionDTO');
                                        expressionDTO.setVisible(newValue == 'com.qpp.job.domain.config.mix.key.ExpressionKey');
                                        expressionDTO.setDisabled(newValue != 'com.qpp.job.domain.config.mix.key.ExpressionKey');
                                        path.setVisible(newValue != 'com.qpp.job.domain.config.mix.key.ExpressionKey');
                                        path.setDisabled(newValue == 'com.qpp.job.domain.config.mix.key.ExpressionKey');
                                    }
                                }
                            },
                            {
                                xtype: 'textfield',
                                name: 'key',
                                itemId: 'key',
                                vtype: 'code',
                                allowBlank: false,
                                fieldLabel: 'key',
                            },
                            {
                                xtype: 'rtattribute_tree_combo',
                                name: 'attribute',
                                itemId: 'attribute',
                                store: rtAttributeStore,
                                allowBlank: false,
                                fieldLabel: '值',
                                listeners: {
                                    change: function (combo, newValue, oldValue) {
                                        if (newValue) {
                                            var expressionDTO = combo.ownerCt.getComponent('expressionDTO');
                                            var record = combo?.tree?.getSelectionModel()?.getSelection()[0];
                                            if (record) {
                                                var valueType = record.get('valueType');
                                                expressionDTO.valueType = valueType;
                                            }
                                        }
                                    }
                                }
                            },
                            {
                                xtype: 'expression_textarea',
                                name: 'expressionDTO',
                                itemId: 'expressionDTO',
                                width: 600,
                                minHeight: 350,
                                flex: 1,
                                hidden: true,
                                disabled: true,
                                resultType: 'expression',
                                fieldLabel: i18n.getKey('value'),
                                contentAttributeStore: contextStore,

                            },
                            {
                                xtype: 'hiddenfield',
                                name: 'expression',
                                itemId: 'expression',
                                diyGetValue: function () {
                                    var me = this;
                                    var expressionDTO = me.ownerCt.getComponent('expressionDTO');
                                    return expressionDTO.getExpression();
                                }
                            },
                        ]
                    }
                }
            },
            {
                name: 'jobLaunchTrigger',
                xtype: 'uxfieldset',
                width: 450,
                border: false,
                hidden: true,
                disabled: true,
                defaults: {
                    margin: '10 0 5 50',
                    allowBlank: false,
                    width: '100%'
                },
                title: i18n.getKey('启动排版时间'),
                tipInfo: '未配置则表示理解执行',
                itemId: 'jobLaunchTrigger',
                combineErrors: false,
                /*        legendItemConfig: {
                            disabledBtn: {
                                hidden: false,
                                disabled: false,
                                isUsable: false,
                            }
                        },*/
                items: [
                    {
                        name: 'clazz',
                        xtype: 'combo',
                        editable: false,
                        allowBlank: false,
                        fieldLabel: i18n.getKey('clazz'),
                        itemId: 'clazz',
                        valueField: 'value',
                        titleField: 'title',
                        haveReset: true,
                        labelWidth: 45,
                        displayField: 'display',
                        value: 'com.qpp.job.domain.config.launch.OrderLaunchTrigger',
                        store: Ext.create('Ext.data.Store', {
                            fields: [
                                'value', 'display', 'title'
                            ],
                            data: [
                                {
                                    value: 'com.qpp.job.domain.config.launch.FixLaunchTrigger',
                                    display: '定时启动',
                                    title: '延时启动'
                                },
                                {
                                    value: 'com.qpp.job.domain.config.launch.DelayLaunchTrigger',
                                    display: '延时启动',
                                    title: '延时启动'
                                },
                                {
                                    value: 'com.qpp.job.domain.config.launch.OrderLaunchTrigger',
                                    display: '整个订单完成后启动',
                                    title: '需要等待所有订单项小版生成后才触发'
                                }
                            ]
                        }),
                        listeners: {
                            change: function (combo, newValue, oldValue) {
                                var cronExpression = combo.ownerCt.getComponent('cronExpression');
                                var seconds = combo.ownerCt.getComponent('seconds');
                                if (newValue == 'com.qpp.job.domain.config.launch.FixLaunchTrigger') {
                                    cronExpression.show();
                                    cronExpression.setDisabled(false);
                                    seconds.hide();
                                    seconds.setDisabled(true);
                                } else if (newValue == 'com.qpp.job.domain.config.launch.DelayLaunchTrigger') {
                                    seconds.show();
                                    seconds.setDisabled(false);
                                    cronExpression.hide();
                                    cronExpression.setDisabled(true);
                                } else {
                                    seconds.hide();
                                    seconds.setDisabled(true);
                                    cronExpression.hide();
                                    cronExpression.setDisabled(true);
                                }
                            }
                        },
                        tipInfo: 'page生成后,按照配置时间进行排版.' +
                            '<br>支持混排的情况下,必须为延时启动为指定时间段' +
                            '<br>只有是否混排配置的值为订单内混排,才会显示“整个订单完成后启动”该选项'
                    },
                    {//为false时，不需要启动时间
                        xtype: 'textarea',
                        name: 'cronExpression',
                        itemId: 'cronExpression',
                        hidden: true,
                        disabled: true,
                        tipInfo: JSTransformHtml('cron表达式格式,具体如何配置,咨询后台开发人员<br>详情可查看<a href="#">https://www.pppet.net/</a>'),
                        fieldLabel: i18n.getKey('cronExpression'),
                    },
                    {//为false时，不需要启动时间
                        xtype: 'numberfield',
                        name: 'seconds',
                        hidden: true,
                        disabled: true,
                        itemId: 'seconds',
                        minValue: 0,
                        fieldLabel: i18n.getKey('秒'),
                    },
                ],
            },
        ],
        listeners: {
            afterrender: function (form) {
                var id = JSGetQueryString('id');
                if (id) {
                    CGP.compose.jobconfig.model.JobConfigModel.load(id, {
                        scope: this,
                        failure: function (record, operation) {
                        },
                        success: function (record, operation) {
                            form.createOrEdit = 'edit';
                            form.recordData = record.getData();
                            form.setValue(form.recordData);
                        },
                        callback: function (record, operation) {
                        }
                    })
                }
            }
        }
    });
    page.add(form);
});

