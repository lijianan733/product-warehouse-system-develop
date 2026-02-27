/**
 * Created by nan on 2020/2/24.
 * 源mvtDataSource和目标mvtDataSource互斥
 *
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productdesignconfig.view.preprocessconfig.view.ConditionMappingConfigGird'
])
Ext.define('CGP.product.view.productconfig.productdesignconfig.view.preprocessconfig.view.BaseInfoForm', {
    extend: 'Ext.form.Panel',
    alias: 'widget.baseinfoform',
    designId: null,
    title: i18n.getKey('自定义预处理'),
    defaults: {
        padding: '10 25 5 25',
        width: 350,
    },
    autoScroll: true,
    getValue: function () {
        var me = this;
        var data = me.getValues();
        var sourceMaterialViewTypes = me.getComponent('sourceMaterialViewTypes');
        var targetMaterialViewType = me.getComponent('targetMaterialViewType');
        var conditionMappingConfigGird = me.getComponent('conditionMappingConfigGird');
        var sourceMaterialViewTypesData = sourceMaterialViewTypes.getSubmitValue();
        var targetMaterialViewTypeData = targetMaterialViewType.getValue();
        var runWhenInit = me.getComponent('runWhenInit');
        data.runWhenInit = runWhenInit.getValue();
        data['conditionMappingConfigs'] = conditionMappingConfigGird.getValue();
        data.sourceMaterialViewTypes = sourceMaterialViewTypesData;
        /*      for (var i in sourceMaterialViewTypesData) {
                  data.sourceMaterialViewTypes.push({
                      _id: i,
                      clazz: sourceMaterialViewTypesData[i].clazz
                  })
              }*/
        for (var i in targetMaterialViewTypeData) {
            data.targetMaterialViewType = ({
                _id: i,
                clazz: targetMaterialViewTypeData[i].clazz
            })
        }
        return data;

    },
    setValue: function (data) {
        var me = this;
        //处理数据
        /*     data.sourceMaterialViewTypes = data.sourceMaterialViewTypes.map(function (item) {
                 return item._id;
             });*/
        data.targetMaterialViewType = [data.targetMaterialViewType._id];
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.xtype == 'gridcombo') {
                item.setInitialValue(data[item.getName()]);
            } else {
                item.diySetValue ? item.diySetValue(data[item.getName()]) : item.setValue(data[item.getName()]);
            }
        }
    },
    isValid: function () {
        var me = this;
        var isValid = true;
        for (var i = 0; i < me.items.items.length; i++) {
            if (!me.items.items[i].isValid()) {
                isValid = false;
            }
        }
        isValid ? null : me.ownerCt.setActiveTab(me);
        return isValid;
    },
    initComponent: function () {
        var me = this;
        var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');
        var sourceMaterialViewTypeDataSourceStore = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.sourceconfig.store.SourceConfigStore', {
            storeId: 'sourceMaterialViewTypeDataSourceStore',
            params: {
                filter: Ext.JSON.encode([{
                    name: 'designId',
                    type: 'string',
                    value: me.designId
                }])
            }
        });
        var sourceMaterialViewTypesStore = Ext.create('Ext.data.Store', {
            model: 'CGP.product.view.productconfig.productdesignconfig.view.sourceconfig.model.SourceConfigModel',
            pageSize: 5,
            proxy: {
                type: 'pagingmemory'
            },
            data: []
        });
        var targetMaterialViewTypeDataSourceStore = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.sourceconfig.store.SourceConfigStore', {
            storeId: 'targetMaterialViewTypeDataSourceStore',
            params: {
                filter: Ext.JSON.encode([{
                    name: 'designId',
                    type: 'string',
                    value: me.designId
                }])
            }
        });
        me.items = [
            {
                xtype: 'textfield',
                name: 'description',
                allowBlank: false,
                value: '默认预处理配置描述',
                fieldLabel: i18n.getKey('description'),
                itemId: 'description'
            },
            {
                xtype: 'textfield',
                name: 'clazz',
                fieldLabel: i18n.getKey('clazz'),
                hidden: true,
                itemId: 'clazz',
                value: 'com.qpp.cgp.domain.preprocess.config.MaterialViewTypePreprocessConfig'
            },
            {
                xtype: 'textfield',
                name: 'designId',
                fieldLabel: i18n.getKey('designId'),
                hidden: true,
                itemId: 'designId',
                value: me.designId
            },
            {
                xtype: 'checkbox',
                name: 'runWhenInit',
                inputValue: true,
                fieldLabel: i18n.getKey('是否初始化时运行'),
                itemId: 'runWhenInit',
            },
            {
                xtype: 'gridfieldhascomplementarydata',
                winTitle: i18n.getKey('源mvt'),
                valueField: '_id',
                fieldLabel: i18n.getKey('源mvt'),
                displayField: 'description',
                editable: false,
                allowBlank: false,
                itemId: 'sourceMaterialViewTypes',
                id: 'sourceMaterialViewTypes',
                name: 'sourceMaterialViewTypes',
                width: 800,
                maxHeight: 350,
                valueSource: 'storeProxy',//’storeData‘,'storeProxy',规定getSubmitValue时，时从store.items还是从store.proxy.data中获取数据
                searchGridCfg: {
                    gridCfg: {
                        editAction: false,
                        deleteAction: false,
                        storeCfg: {//配置store的所有参数，只是把创建store推后到新建弹窗时
                            autoLoad: true,
                            clazz: 'CGP.product.view.productconfig.productdesignconfig.view.sourceconfig.store.SourceConfigStore',
                        },
                    },
                    filterCfg: {
                        header: false,
                        height: 80,
                        layout: {
                            type: 'table',
                            columns: 2
                        },
                        items: [
                            {
                                name: '_id',
                                xtype: 'textfield',
                                fieldLabel: i18n.getKey('id'),
                                isLike: false,
                                itemId: '_id',
                            },
                            {
                                name: 'description',
                                xtype: 'textfield',
                                fieldLabel: i18n.getKey('description'),
                                itemId: 'description'
                            },
                            {
                                name: 'designId',
                                xtype: 'hiddenfield',
                                fieldLabel: i18n.getKey('designId'),
                                itemId: 'designId',
                                value: me.designId
                            },
                            {
                                xtype: 'combo',
                                name: 'clazz',
                                fieldLabel: i18n.getKey('config') + i18n.getKey('type'),
                                itemId: 'clazz',
                                editable: false,
                                valueField: 'value',
                                multiSelect: false,
                                displayField: 'display',
                                matchFieldWidth: false,
                                store: Ext.create('Ext.data.Store', {
                                    fields: [
                                        'value', 'display'
                                    ],
                                    data: [
                                        {
                                            value: 'com.qpp.cgp.domain.preprocess.config.RtObjectSourceConfig',
                                            display: 'RtObjectSourceConfig'
                                        },
                                        {
                                            value: 'com.qpp.cgp.domain.preprocess.config.PageContentSourceConfig',
                                            display: 'PageContentSourceConfig'
                                        },
                                        {
                                            value: 'com.qpp.cgp.domain.preprocess.config.PageContentTemplateSourceConfig',
                                            display: 'PageContentTemplateSourceConfig'
                                        },
                                        {
                                            value: 'com.qpp.cgp.domain.preprocess.config.StaticPageContentLibrarySourceConfig',
                                            display: 'StaticPageContentLibrarySourceConfig'
                                        }
                                    ]
                                })
                            }
                        ]
                    }
                },
                gridConfig: {
                    autoScroll: true,
                    viewConfig: {
                        enableTextSelection: true
                    },
                    store: sourceMaterialViewTypesStore,
                    bbar: {
                        xtype: 'pagingtoolbar',
                        store: sourceMaterialViewTypesStore,
                        emptyMsg: i18n.getKey('noData')
                    },
                    columns: [
                        {
                            text: i18n.getKey('id'),
                            dataIndex: '_id',
                            xtype: 'atagcolumn',
                            dataQTip: '跳转查看详情',
                            clickHandler: function (value, metaData, record) {
                                var sourceConfigId = record.getId();
                                var designId = JSGetQueryString('designId');
                                var productId = JSGetQueryString('productId');
                                var productBomConfigId = JSGetQueryString('productBomConfigId');
                                builderConfigTab.manageSourceConfig(designId, productBomConfigId, productId, sourceConfigId);
                            },
                        },
                        {
                            text: i18n.getKey('description'),
                            flex: 1,
                            dataIndex: 'description',
                        }, {
                            text: i18n.getKey('type'),
                            dataIndex: 'clazz',
                            flex: 1,
                            renderer: function (value, metadata, record) {
                                return value.split('.').pop();
                            }
                        },
                    ]
                },
                diyGetValue: function () {
                    var me = this;
                    return me.getSubmitValue();
                }
            },
            {
                fieldLabel: i18n.getKey('目标mvt'),
                store: targetMaterialViewTypeDataSourceStore,
                multiSelect: false,
                xtype: 'gridcombo',
                valueField: '_id',
                displayField: 'description',
                editable: false,
                allowBlank: false,
                name: 'targetMaterialViewType',
                itemId: 'targetMaterialViewType',
                matchFieldWidth: false,
                filterCfg: {
                    height: 80,
                    layout: {
                        type: 'column',
                        columns: 2
                    },
                    fieldDefaults: {
                        labelAlign: 'right',
                        layout: 'anchor',
                        width: 220,
                        style: 'margin-right:20px; margin-top : 5px;',
                        labelWidth: 70
                    },
                    items: [
                        {
                            name: '_id',
                            xtype: 'textfield',
                            isLike: false,
                            fieldLabel: i18n.getKey('id'),
                            itemId: '_id'
                        },
                        {
                            name: 'description',
                            xtype: 'textfield',
                            fieldLabel: i18n.getKey('description'),
                            itemId: 'description'
                        },
                        {
                            xtype: 'combo',
                            name: 'clazz',
                            fieldLabel: i18n.getKey('config') + i18n.getKey('type'),
                            itemId: 'clazz',
                            editable: false,
                            valueField: 'value',
                            multiSelect: false,
                            displayField: 'display',
                            matchFieldWidth: false,
                            store: Ext.create('Ext.data.Store', {
                                fields: [
                                    'value', 'display'
                                ],
                                data: [
                                    {
                                        value: 'com.qpp.cgp.domain.preprocess.config.RtObjectSourceConfig',
                                        display: 'RtObjectSourceConfig'
                                    },
                                    {
                                        value: 'com.qpp.cgp.domain.preprocess.config.PageContentSourceConfig',
                                        display: 'PageContentSourceConfig'
                                    },
                                    {
                                        value: 'com.qpp.cgp.domain.preprocess.config.PageContentTemplateSourceConfig',
                                        display: 'PageContentTemplateSourceConfig'
                                    },
                                    {
                                        value: 'com.qpp.cgp.domain.preprocess.config.StaticPageContentLibrarySourceConfig',
                                        display: 'StaticPageContentLibrarySourceConfig'
                                    }
                                ]
                            })
                        },
                        {
                            name: 'designId',
                            xtype: 'textfield',
                            columnWidth: 0,
                            value: me.designId,
                            isLike: false,
                            hidden: true,
                            fieldLabel: i18n.getKey('designId'),
                            itemId: 'designId'
                        }
                    ]
                },
                gridCfg: {
                    store: targetMaterialViewTypeDataSourceStore,
                    width: 650,
                    height: 280,
                    columns: [
                        {
                            text: i18n.getKey('id'),
                            dataIndex: '_id',
                            xtype: 'componentcolumn',
                            renderer: function (value, matete, record) {
                                return {
                                    xtype: 'displayfield',
                                    value: '<a href="#")>' + record.getId() + '</a>',
                                    sourceConfigId: record.getId(),
                                    listeners: {
                                        render: function (display) {
                                            var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                            var ela = Ext.fly(a); //获取到a元素的element封装对象
                                            ela.on("click", function () {
                                                var designId = JSGetQueryString('designId');
                                                var productId = JSGetQueryString('productId');
                                                var productBomConfigId = JSGetQueryString('productBomConfigId');
                                                builderConfigTab.manageSourceConfig(designId, productBomConfigId, productId, display.sourceConfigId);
                                            });
                                        }
                                    }
                                };
                            }
                        },
                        {
                            text: i18n.getKey('description'),
                            flex: 1,
                            dataIndex: 'description',
                        }, {
                            text: i18n.getKey('type'),
                            dataIndex: 'clazz',
                            itemId: 'clazz',
                            flex: 1,
                            renderer: function (value, metadata, record) {
                                return value.split('.').pop();
                            }
                        },
                    ],
                    bbar: Ext.create('Ext.PagingToolbar', {
                        store: targetMaterialViewTypeDataSourceStore,
                        displayInfo: true, // 是否 ? 示， 分 ? 信息
                        displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                        emptyMsg: i18n.getKey('noData')
                    })
                },
                gotoConfigHandler: function () {
                    var sourceConfigId = this.getSubmitValue()
                    var designId = JSGetQueryString('designId');
                    var productId = JSGetQueryString('productId');
                    var productBomConfigId = JSGetQueryString('productBomConfigId');
                    builderConfigTab.manageSourceConfig(designId, productBomConfigId, productId, sourceConfigId);
                }
            },
            {
                xtype: 'conditionmappingconfiggird',
                itemId: 'conditionMappingConfigGird',
                width: 1000,
                name: 'conditionMappingConfigs',
                title: '<font color=green>' + i18n.getKey('conditionMappingConfig') + '</font>',//根据条件判断是啥类型
                header: {//头部的样式
                    style: 'background-color:white;',
                    color: 'black',
                    border: '0 0 0 0'
                },
                designId: me.designId,
                isValid: function () {
                    return true;
                },
                getName: function () {
                    return this.name;
                }
            }
        ];
        me.callParent();
    }
})
