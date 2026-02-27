/**
 * Created by nan on 2020/7/1.
 */
Ext.define('CGP.product.view.productconfig.productimpositionconfig.view.compositionconfig.view.GenerateJobConfig.view.EditGenerateJobConfigForm', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    requires: [
        'CGP.product.view.productconfig.productimpositionconfig.view.compositionconfig.view.GenerateJobConfig.store.JobConfigStore',
        'CGP.common.rttypetortobject.view.RtTypeAttributeValueExInputForm',
        'CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.store.ProductMaterialViewTypeVersionFiveStore',
        'CGP.product.view.productconfig.productimpositionconfig.view.compositionconfig.view.GenerateJobConfig.view.EditPageGenerateConfigWindow',
        'CGP.common.rttypetortobject.view.RtTypeAttributeInputFieldContainer',
        'CGP.common.condition.ConditionFieldV3',
        'CGP.common.condition.view.ConditionFieldContainer',
        'CGP.product.view.productconfig.productimpositionconfig.view.compositionconfig.view.GenerateJobConfig.config.Config',
        'CGP.material.view.information.views.ComponentPathTreeCombo'
    ],
    alias: 'widget.editgeneratejobconfigform',
    defaults: {
        width: 400,
        margin: '10 30 10 30',
        allowBlank: false,
    },
    autoScroll: true,
    singleJobConfig: null,
    isValidForItems: true,//是否校验时用getFields来获取所有field
    recordData: null,
    impositionId: null,
    bomConfigId: null,
    productId: null,//该配置可能为空
    compositeJobConfigId: null,
    designId: null,//个impression配置关联的最新design配置id,这里选用的pmvt是
    commonExpression: false,//是否有共有的执行条件
    listeners: {
        afterrender: function (form) {
            var me = this;
            if (me.recordData) {
                me.diySetValue(me.recordData);
            }
            me.designId = me.controller.getLatestProductConfigDesign(me.impositionId).id;
        }
    },
    diyGetValue: function () {
        var me = this,
            items = me.items.items,
            result = {};

        items.forEach(item => {
            var {name} = item;
            result[name] = item.diyGetValue ? item.diyGetValue() : item.getValue()
        })

        // var data = me.getValue();
        var data = result;

        //对conditionDTO字段进行处理，用改字段生成condition字段,如果以前有旧数据,使用以前的
        //如果是使用conditionDTO组件，再期其清空数据时，把condition也做清除

        var conditionDTO = me.getComponent('conditionDTO');
        var condition = me.getComponent('condition');
        if (conditionDTO.hidden == false) {
            if (data.conditionDTO) {
                data.condition = conditionDTO.getExpression();
            } else {
                data.condition = null;
            }
        }
        //多job的情况
        if (conditionDTO.hidden == true && condition.hidden == true) {
            data.condition = conditionDTO.getExpression();
            data.conditionDTO = conditionDTO.getValue();
        }
        return data;
    },
    diySetValue: function (data) {
        var me = this,
            items = me.items.items;

        me.setValue(data);
        items.forEach(item => {
            var {name} = item;
            item.diySetValue ? item.diyGetValue(data[name]) : item.getValue(data[name]);
        })
        
        //新的条件组件的设置值处理
        var condition = me.getComponent('condition');
        var conditionDTO = me.getComponent('conditionDTO');
        if (me.commonExpression) {
            conditionDTO.hide();
            conditionDTO.setDisabled(true);
            condition.hide();
        } else {
            if (data.conditionDTO) {
                //如果有配置conditionDto，则显示新的条件组件，否则使用旧的
                conditionDTO.show();
                conditionDTO.setDisabled(false);
                condition.hide();
                condition.setDisabled(true);
            } else {
                if (Ext.isEmpty(data.condition)) {
                    //两个都没配置使用新的组件
                    conditionDTO.show();
                    conditionDTO.setDisabled(false);
                    condition.hide();
                    condition.setDisabled(true);
                } else {
                    condition.show();
                    condition.setDisabled(false);
                    conditionDTO.hide();
                    conditionDTO.setDisabled(true);
                }
            }
        }
    },
    initComponent: function () {
        var me = this,
            controller = me.controller = Ext.create('CGP.product.view.productconfig.productimpositionconfig.view.compositionconfig.view.GenerateJobConfig.controller.Controller'),
            jobRtTypeId = me.singleJobConfig.context ? me.singleJobConfig.context._id : null,
            generatePageConfigData = [];

        me.impositionId = JSGetQueryString('impositionId');
        for (var i = 0; i < me.singleJobConfig.pages.length; i++) {
            generatePageConfigData.push({
                clazz: "com.qpp.cgp.composing.config.PageGenerateConfig",
                pageConfigId: me.singleJobConfig.pages[i],
                contextConfig: null,
                isExtra: true,
                designDataConfig: null,
            })
        }

        //构建表达式的数据
        var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab'),
            productId = builderConfigTab.productId,
            contentData = controller.buildContentData(productId),
            contextTemplate = controller.buildContentTemplate(contentData),
            rtTypeId = JSGetQueryString('rtTypeId'),
            rtAttribute = controller.getRtAttribute(rtTypeId);

        if (rtAttribute?.length > 0) {
            contentData = contentData.concat(rtAttribute);
        }

        var productMaterialViewTypeVersionFiveStore = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.store.ProductMaterialViewTypeVersionFiveStore', {
                proxy: {
                    type: 'uxrest',
                    url: adminPath + 'api/productConfigImpositions/' + me.impositionId + '/productMaterialViewTypes',
                    reader: {
                        type: 'json',
                        root: 'data'
                    }
                }
            }),
            {_id, name, type} = controller.getMaterialInfo(me.impositionId),
            iconImage = type === 'MaterialSpu' ? 'S.png' : 'T.png',
            store = Ext.create('CGP.material.store.SelectBomTree', {
                root: {
                    _id: _id,
                    name: name,
                    type: type,
                    leaf: false,
                    expanded: true,
                    children: [],
                    icon: path + `partials/material/${iconImage}`
                },
            })
        
        store.on('load', function (store, node, records) {
            Ext.Array.each(records, function (item) {
                var type = item.get('type');
                if (type == 'MaterialType') {
                    item.set('icon', path + 'partials/material/T.png');
                } else if (type == 'MaterialSpu') {
                    item.set('icon', path + 'partials/material/S.png');
                } else {
                    item.set('icon', path + 'partials/material/B.png');
                }
            });
            Ext.each(records, function (item) {
                if ('root' != item.data._id) {
                    item.setId(item.data.parentId + '-' + item.data._id);
                    item.commit();
                }
            });
        });
        store.on('beforeload', function (store, node, records) {
            var {clazz, parentId} = node['node']['data'],
                parentIds = parentId.split('-');

            if (clazz === 'com.qpp.cgp.domain.bom.MaterialSpu' || clazz === 'com.qpp.cgp.domain.bom.MaterialType') {
                var newId = parentIds[parentIds.length - 2];
                store.proxy.url = adminPath + 'api/materials/bomTree/{id}/children?type=material&materialId=' + newId;
            } else {
                var newId = parentIds[parentIds.length - 1];
                store.proxy.url = adminPath + 'api/materials/bomTree/{id}/children?type=bomitem&materialId=' + newId;
            }
        })

        me.items = [
            {
                xtype: 'displayfield',
                name: 'productConfigImpositionId',
                hidden: true,
                value: me.impositionId
            },
            {
                xtype: 'displayfield',
                name: 'clazz',
                hidden: true,
                value: 'com.qpp.cgp.composing.config.JobGenerateConfig'
            },
            {
                xtype: 'displayfield',
                name: 'singleJobConfigId',
                hidden: true,
                value: me.singleJobConfig._id,
            },
            {
                xtype: 'displayfield',
                name: 'compositeJobConfigId',
                hidden: true,
                value: me.compositeJobConfigId,
            },
            {
                xtype: 'uxfieldcontainer',
                name: 'singleJobConfig',
                fieldLabel: i18n.getKey('job配置信息'),
                defaults: {
                    margin: '5 0 0 105',
                    allowBlank: false,
                    width: '100%',
                },
                items: [
                    {
                        xtype: 'displayfield',
                        name: '_id',
                        hidden: true,
                        value: me.singleJobConfig._id,
                    },
                    {
                        xtype: 'displayfield',
                        name: 'clazz',
                        hidden: true,
                        value: 'com.qpp.job.domain.config.SingleJobConfig',
                    },
                    {
                        xtype: 'atag_displayfield',
                        fieldLabel: i18n.getKey('id'),
                        name: '_id',
                        value: me.singleJobConfig._id,
                        clickHandler: function () {
                            var me = this;
                            JSOpen({
                                id: 'jobconfigpage',
                                url: path + 'partials/compose/jobconfig/main.html?_id=' + me.getValue(),
                                title: i18n.getKey('jobconfig'),
                                refresh: true
                            })
                        },
                        diySetValue: function () {
                        },
                    },
                    {
                        xtype: 'displayfield',
                        name: 'name',
                        fieldLabel: i18n.getKey('name'),
                        value: me.singleJobConfig.name
                    }, {
                        xtype: 'displayfield',
                        name: 'jobType',
                        fieldLabel: i18n.getKey('jobType'),
                        value: me.singleJobConfig.jobType
                    }
                ]
            },
            {
                xtype: 'textfield',
                name: 'name',
                itemId: 'name',
                fieldLabel: i18n.getKey('name'),
            },
            {
                xtype: 'checkboxgroup',
                fieldLabel: i18n.getKey('主预览'),
                name: 'isMainComp',
                itemId: 'isMainComp',
                columns: 2,
                allowBlank: true,
                hidden: !me.preview,
                disabled: !me.preview,
                items: [
                    {
                        width: 80,
                        name: 'isMainComp',
                        inputValue: true
                    },
                ],
                diySetValue: function (data) {
                    var me = this;

                    return me.setValue({
                        isMainComp: data
                    })
                },
                diyGetValue: function () {
                    var me = this,
                        {isMainComp} = me.getValue();

                    return !!isMainComp;
                },
            },
            {
                xtype: 'componentpathtreecombo',
                itemId: 'materialPath',
                name: 'materialPath',
                fieldLabel: i18n.getKey('组件路径'),
                store: store,
                allowBlank: true,
                hidden: !me.preview,
                disabled: !me.preview,
                listeners: {
                    change: function (field, newValue, oldValue) {
                        var recordPath = field.recordPath;
                        if (recordPath) {
                            // 转数组 清除数组中空数据 转换为字符串
                            var result = recordPath[newValue].split('/').filter(item => item).join(',')

                            field.setRawValue(result);
                        }
                    }
                }
            },
            {
                xtype: 'checkboxgroup',
                fieldLabel: i18n.getKey('compose') + i18n.getKey('type'),
                name: 'supportTypes',
                columns: 2,
                allowBlank: true,
                vertical: true,
                items: [
                    {
                        boxLabel: i18n.getKey('NORMAL') + i18n.getKey('compose'),
                        name: 'supportTypes',
                        inputValue: 'DEFAULT',
                        checked: true
                    },
                    {
                        boxLabel: i18n.getKey('template') + i18n.getKey('compose'),
                        name: 'supportTypes',
                        inputValue: 'TEMPLATE'
                    }
                ],
                diyGetValue: function () {
                    var me = this, data = [];
                    if (Ext.Object.getValues(me.getValue())[0]) {
                        data = data.concat(Ext.Object.getValues(me.getValue())[0]);
                    }
                    return data;
                },
                diySetValue: function (data) {
                    var me = this;
                    var value = {};
                    value[me.name] = data;
                    me.setValue(value);
                }
            },
            {
                xtype: 'expressionfield',
                fieldLabel: me.commonExpression ? i18n.getKey('公有的执行条件') : i18n.getKey('执行条件'),
                name: 'condition',
                hidden: true,
                tipInfo: me.commonExpression ? '混合的Job生成配置共用同一个执行条件' : null,
                itemId: 'condition',
                allowBlank: true,
                defaultResultType: 'Boolean',
                uxTextareaContextData: {},
                defaultExpression: 'function expression(args) { return true; }',
                defaultClazz: 'com.qpp.cgp.expression.Expression',
                expressionConfig: {
                    emptyText: '例如：function expression(args) { return args.context.batchId == 1 }'
                }
            },
            {
                xtype: 'hiddenfield',
                itemId: 'mixable',
                name: 'mixable',
                diyGetValue: function () {
                    var me = this;
                    return me.ownerCt.getComponent('mixableDTO').getExpression();
                }
            },
            {
                xtype: 'conditionfieldv3',
                itemId: 'mixableDTO',
                name: 'mixableDTO',
                fieldLabel: '混排条件',
                allowBlank: true,
                contentData: contentData,
                valueType: 'expression',
                conditionWindowConfig: {
                    conditionFieldContainerConfig: {
                        conditionPanelItems: {
                            qtyConditionGridPanel: {
                                hidden: false,
                            }
                        }
                    }
                }
            },
            {
                xtype: 'conditionfieldv3',
                itemId: 'conditionDTO',
                checkOnly: false,
                inputModel: 'MULTI',
                name: 'conditionDTO',
                fieldLabel: me.commonExpression ? i18n.getKey('公有的执行条件') : i18n.getKey('执行条件'),
                hidden: me.commonExpression,
                contextTemplate: contextTemplate,
                contentData: contentData,
                // rtAttribute: rtAttribute,
                valueType: 'expression',
                tipInfo: me.commonExpression ? '混合的Job生成配置共用同一个执行条件' : null,
                allowBlank: true,
                conditionWindowConfig: {
                    conditionFieldContainerConfig: {
                        conditionPanelItems: {
                            qtyConditionGridPanel: {
                                hidden: false,
                            }
                        }
                    }
                }
            },
            {
                xtype: 'rttypeattributeinputfieldcontainer',
                width: 700,
                itemId: 'contextConfig',
                name: 'contextConfig',
                allowBlank: false,
                rtTypeId: jobRtTypeId,
                fieldLabel: i18n.getKey('上下文')
            },
            {
                xtype: 'gridfieldextendcontainer',
                name: 'pages',
                itemId: 'pages',
                fieldLabel: i18n.getKey('page生成配置'),
                msgTarget: 'none',
                width: '100%',
                hidden: Ext.isEmpty(me.singleJobConfig.pages),
                disabled: Ext.isEmpty(me.singleJobConfig.pages),
                allowBlank: false,
                gridConfig: {
                    autoScroll: true,
                    minHeight: 120,
                    maxHeight: 450,
                    store: Ext.create('Ext.data.Store', {
                        xtype: 'store',
                        fields: [
                            {
                                name: 'pageConfigId', type: 'string'
                            },
                            {
                                name: 'designDataConfig', type: 'object'
                            },
                            {
                                name: 'contextConfig', type: 'object'
                            },
                            {
                                name: 'clazz',
                                type: 'string',
                                defaultValue: 'com.qpp.cgp.composing.config.PageGenerateConfig'
                            },
                            {
                                name: '_id',//这不是记录的唯一标识，其实是designId，要就问志勇
                                type: 'string'
                            }, {
                                name: 'isExtra',
                                type: 'boolean',
                                defaultValue: true,
                            },
                            {
                                name: 'condition',
                                type: 'object',
                            },
                            {
                                name: 'conditionDTO',
                                type: 'object',
                            },

                        ],
                        proxy: {
                            type: 'memory'
                        },
                        data: generatePageConfigData
                    }),
                    tbar: {
                        hidden: true,
                    },
                    columns: [
                        {
                            xtype: 'actioncolumn',
                            tdCls: 'vertical-middle',
                            itemId: 'actioncolumn',
                            width: 60,
                            sortable: false,
                            resizable: false,
                            menuDisabled: true,
                            items: [
                                {
                                    iconCls: 'icon_edit icon_margin',
                                    itemId: 'actionedit',
                                    tooltip: 'Edit',
                                    handler: function (view, rowIndex, colIndex, icon, event, record) {
                                        var grid = view.ownerCt;
                                        var pageConfigId = record.get('pageConfigId');
                                        var pageConfig = controller.getPageConfigs(pageConfigId)[0];
                                        try {
                                            var win = Ext.create('CGP.product.view.productconfig.productimpositionconfig.view.compositionconfig.view.GenerateJobConfig.view.EditPageGenerateConfigWindow', {
                                                productMaterialViewTypeStore: productMaterialViewTypeVersionFiveStore,
                                                pageConfigId: pageConfigId,
                                                pageConfig: pageConfig,
                                                gridFieldGrid: grid,
                                                record: record,
                                                contextTemplate: contextTemplate,
                                                contentData: contentData,
                                                rowIndex: rowIndex,
                                                designId: me.designId,
                                                bomConfigId: me.bomConfigId
                                            });
                                            win.show();
                                        } catch (e) {
                                            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('page数据有错误!'));
                                            console.warn(e);
                                        }
                                    }
                                },
                                {
                                    iconCls: 'icon_remove icon_margin',
                                    tooltip: '关联的Job上已不存在该Page配置',
                                    isDisabled: function (view, rowIndex, colIndex, actionColumns, record) {
                                        var me = this;
                                        return (record.raw.isExtra);
                                    },
                                    handler: function (view, rowIndex, colIndex) {
                                        var store = view.getStore();
                                        store.proxy.data.splice(rowIndex, 1);
                                        store.load();
                                    }
                                }
                            ]
                        },
                        {
                            text: i18n.getKey('pageConfig'),
                            dataIndex: 'pageConfigId',
                            width: 350,
                            xtype: 'atagcolumn',
                            getDisplayName: function (value, metadata, record) {
                                var page = controller.getPageConfigs(value)[0];
                                return '<a href="#" style="color: blue">(' + page._id + ')</a>' + page.name;
                            },
                            clickHandler: function (value, metadata, record) {
                                var page = controller.getPageConfigs(value)[0];
                                JSOpen({
                                    id: 'pageconfigpage',
                                    url: path + 'partials/compose/pageconfig/main.html?_id=' + page._id,
                                    title: 'pageConfig',
                                    refresh: true
                                })
                            }
                        },
                        /*                        {
                                                    text: i18n.getKey('PMVT/MMVT'),
                                                    dataIndex: 'designDataConfig',
                                                    width: 200,
                                                    xtype: 'componentcolumn',
                                                    renderer: function (value, metadata, record) {
                                                        if (value.productMaterialViewTypeId) {
                                                            metadata.tdAttr = 'data-qtip="查看productMaterialViewType配置"';
                                                            return {
                                                                xtype: 'displayfield',
                                                                value: '<a href="#" style="color: blue" )>' + value.productMaterialViewTypeId + '</a>',
                                                                listeners: {
                                                                    render: function (display) {
                                                                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                                                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                                                                        ela.on("click", function () {
                                                                            //以关联的最新的design来查看
                                                                            controller.checkProductMaterialViewType(value.productMaterialViewTypeId, me.productId, me.bomConfigId, me.designId);
                                                                        });
                                                                    }
                                                                }
                                                            };
                                                        } else if (value.materialViewTypeCode) {
                                                            return null;
                                                        }
                                                    }
                                                }*/
                        {
                            xtype: 'atagcolumn',
                            text: i18n.getKey('PMVT/MMVT'),
                            dataIndex: 'designDataConfig',
                            width: 200,
                            getDisplayName: function (value, metaDate, record) {
                                console.log('xxxxxxxxxxxxxxxx')
                                if (value.productMaterialViewTypeCode) {
                                    var code = value.productMaterialViewTypeCode;
                                    var str = 'PMVT(code):' + code;
                                    return '<a href="#">' + JSTransformHtml(str) + '</a>';
                                } else if (value.materialViewTypeCode) {
                                    var code = value.materialViewTypeCode;
                                    var str = 'MMVT(code):' + code;
                                    return '<a href="#">' + JSTransformHtml(str) + '</a>';
                                } else if (value.productMaterialViewTypeId) {
                                    return '<a href="#">productMaterialViewTypeId:' + value.productMaterialViewTypeId + '</a>';
                                } else {
                                    return '';
                                }
                            },
                            clickHandler: function (value, metaDate, record) {
                                if (value.productMaterialViewTypeCode) {
                                    var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');
                                    var productId = builderConfigTab.productId;
                                    var productMaterialViewTypeId = value.productMaterialViewTypeId
                                    builderConfigTab.managerProductMaterialViewType(me.designId, me.bomConfigId, productId, productMaterialViewTypeId, i18n.getKey('productMaterialViewType'), '');
                                } else if (value.materialViewTypeCode) {
                                    var materialPath = value.materialPath || '';
                                    var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');
                                    builderConfigTab.managerMMVT(me.designId, materialPath, '', me.bomConfigId);
                                } else if (value.productMaterialViewTypeId) {
                                    controller.checkProductMaterialViewType(value.productMaterialViewTypeId, me.productId, me.bomConfigId, me.designId);

                                }
                            }
                        },
                        {
                            text: i18n.getKey('materialPath'),
                            dataIndex: 'designDataConfig',
                            width: 200,
                            hidden: true,
                            renderer: function (value, meta, record) {
                                meta.tdAttr = 'data-qtip="' + value.materialPath + '"';
                                if (value) {
                                    return value.materialPath;
                                }
                            }
                        },
                        {
                            xtype: 'atagcolumn',
                            text: i18n.getKey('执行条件'),
                            dataIndex: 'conditionDTO',
                            width: 120,
                            getDisplayName: function (value, metaData, record) {
                                if (value) {
                                    return '<a href="#">查看</a>';
                                } else {
                                    return '无条件执行';
                                }
                            },
                            clickHandler: function (value) {
                                var win = Ext.create('Ext.window.Window', {
                                    modal: true,
                                    constrain: true,
                                    title: i18n.getKey('查看条件'),
                                    items: [
                                        {
                                            xtype: 'conditionfieldcontainer',
                                            width: 800,
                                            rawData: value,
                                            checkOnly: true,
                                            readOnly: true,
                                            fieldLabel: null,
                                            contextTemplate: contextTemplate,
                                            contentData: contentData,
                                        }
                                    ]
                                });
                                win.show();
                            }
                        },
                        {
                            text: i18n.getKey('pciQty'),
                            dataIndex: 'designDataConfig',
                            width: 100,
                            renderer: function (value, meta, record) {
                                //meta.tdAttr = 'data-qtip="' + value.materialPath + '"';
                                if (value.pciQty) {
                                    return value.pciQty;
                                }
                            }
                        },
                        {
                            text: i18n.getKey('上下文变量'),
                            dataIndex: 'contextConfig',
                            flex: 1,
                            minWidth: 100,
                            xtype: 'componentcolumn',
                            renderer: function (value, metadata, record) {
                                if (value) {
                                    var page = controller.getPageConfigs(record.get('pageConfigId'))[0];
                                    return {
                                        xtype: 'displayfield',
                                        value: '<a href="#")>查看</a>',
                                        listeners: {
                                            render: function (display) {
                                                var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                                var ela = Ext.fly(a); //获取到a元素的element封装对象
                                                ela.on("click", function () {
                                                    controller.showContext(value, page.context);
                                                });
                                            }
                                        }
                                    };
                                }
                            }
                        },
                    ]
                },
                diySetValue: function (data) {
                    var me = this;
                    var store = me.getStore();
                    for (var i = 0; i < data.length; i++) {
                        //是否在job配置中存在
                        var index = store.findExact('pageConfigId', data[i].pageConfigId + '', 0);
                        data[i].isExtra = (index != -1);
                        if (data[i].isExtra == true) {
                            //存在了就覆盖
                            store.proxy.data[index] = data[i];
                        } else {
                            //不存在了就添加
                            store.proxy.data.push(data[i]);
                        }
                        //处理旧数据里面designDataConfig缺失clazz
                        if (data[i].designDataConfig) {
                            data[i].designDataConfig.clazz = 'com.qpp.cgp.composing.config.PageDesignDataConfig';
                        }
                        //对直接在数据库里面创建的condition且没有conditionDTO的数据处里
                        if (data[i].condition && Ext.isEmpty(data[i].conditionDTO)) {
                            data[i].conditionDTO = {
                                "clazz": "com.qpp.cgp.domain.executecondition.InputCondition",
                                "operation": {
                                    "clazz": "com.qpp.cgp.domain.executecondition.operation.CustomExpressionOperation",
                                    "operations": [],
                                    "expression": data[i].condition.expression,
                                },
                                "conditionType": "custom",
                            }
                        }
                    }
                    store.load();
                },
                validate: function () {
                    var me = this;
                    if (me.disabled) {
                        return true;
                    }
                    var isValid = true;
                    var data = me.gridConfig.store.data.items;
                    for (var i = 0; i < data.length; i++) {
                        var item = data[i].getData();
                        if (Ext.Object.isEmpty(item.designDataConfig)) {
                            me.errorStr = 'page生成配置中每条配置必须完备';
                            me.setActiveError(me.errorStr);
                            me.renderActiveError();
                            isValid = false;
                            break;
                        }
                        if (data[i].raw.isExtra == false) {
                            me.errorStr = '关联的job配置中删除了部分page配置,请手动处理';
                            me.setActiveError(me.errorStr);
                            me.renderActiveError();
                            isValid = false;
                            break;
                        }
                    }
                    return isValid;
                },
                getErrors: function () {
                    var me = this;
                    return me.errorStr;
                },
            }
        ];
        me.callParent();
    },
})
