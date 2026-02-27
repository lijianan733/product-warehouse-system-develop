/**
 * Created by nan on 2021/7/27
 *
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.dmu.model.DMUModel',
    'CGP.mmaterialprocess.processcharacterdescription.view.OutFieldSet',
    'CGP.mmaterialprocess.lossrate.view.tech.TechRtObjectCharacterGrid',
    'CGP.mmaterialprocess.processcharacterdescription.view.InputInfoGridField',
    'CGP.mmaterialprocess.processcharacterdescription.store.ProcessCharacterDescriptionStore'
])
Ext.onReady(function () {
    var processCharacterStore = Ext.create('CGP.mmaterialprocess.processcharacterdescription.store.ProcessCharacterDescriptionStore');
    //single,multi
    var type = JSGetQueryString('type');
    var singleConfig = [
        {
            xtype: 'textfield',
            name: 'clazz',
            itemId: 'clazz',
            hidden: true,
            value: 'com.qpp.qris.eds.domain.dbom.material.DMUAndProcessConnector'
        },
        {
            name: 'processDescription',
            itemId: 'processDescription',
            xtype: 'gridcombo',
            fieldLabel: i18n.getKey('关联工序特征'),
            allowBlank: true,
            displayField: 'idReference',
            valueField: 'idReference',
            store: processCharacterStore,
            multiSelect: false,
            editable: false,
            width: 380,
            matchFieldWidth: false,
            valueType: 'idReference',//recordData,idReference,id为可选的值类型
            filterCfg: {
                height: 80,
                layout: {
                    type: 'column',
                    columns: 2
                },
                defaults: {
                    width: 250,
                },
                items: [
                    {
                        name: '_id',
                        xtype: 'textfield',
                        hideTrigger: true,
                        isLike: false,
                        allowDecimals: false,
                        fieldLabel: i18n.getKey('id'),
                        itemId: 'id'
                    },
                    {
                        name: 'description',
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('description'),
                        itemId: 'description'
                    },
                    {
                        name: 'clazz',
                        xtype: 'combo',
                        fieldLabel: i18n.getKey('type'),
                        itemId: 'clazz',
                        valueField: 'value',
                        displayField: 'display',
                        editable: false,
                        isLike: false,
                        store: Ext.create('Ext.data.Store', {
                            fields: ['value', 'display'],
                            data: [
                                {
                                    value: 'com.qpp.qris.eds.domain.dbom.process.SingleProcessDescription',
                                    display: i18n.getKey('单工序特征')
                                },
                                {
                                    value: 'com.qpp.qris.eds.domain.dbom.process.CollectiveProcessDescription',
                                    display: i18n.getKey('多工序特征')
                                },
                            ]
                        })
                    },
                ]
            },
            gridCfg: {
                store: processCharacterStore,
                height: 300,
                width: 550,
                columns: [
                    {
                        dataIndex: '_id',
                        width: 150,
                        text: i18n.getKey('id'),
                    },
                    {
                        dataIndex: 'description',
                        text: i18n.getKey('description'),
                        width: 250,
                    },
                    {
                        dataIndex: 'clazz',
                        text: i18n.getKey('type'),
                        flex: 1,
                        renderer: function (value, mateData, record) {
                            if (value == 'com.qpp.qris.eds.domain.dbom.process.SingleProcessDescription') {
                                return '单工序特征';
                            } else if (value == 'com.qpp.qris.eds.domain.dbom.process.CollectiveProcessDescription') {
                                return '多工序特征';
                            }
                        }
                    }],
                bbar: {
                    xtype: 'pagingtoolbar',
                    store: processCharacterStore,
                }
            },
        },
        {
            xtype: 'inputinfogridgield',
            name: 'connectorInputs',
            itemId: 'connectorInputs',
            minHeight: 100,
            width: 650,
            allowBlank: true,
        }
    ];
    var page = Ext.widget({
        block: 'mmaterialprocess/dmu',
        i18nblock: i18n.getKey('DMU'),
        xtype: 'uxeditpage',
        gridPage: 'main.html',
        formCfg: {
            remoteCfg: false,
            layout: 'vbox',
            useForEach: true,
            isValidForItems: true,
            model: 'CGP.mmaterialprocess.dmu.model.DMUModel',
            items: [
                {
                    name: 'description',
                    xtype: 'textarea',
                    allowBlank: false,
                    fieldLabel: i18n.getKey('description'),
                    itemId: 'description'
                },
                {
                    name: '_id',
                    itemId: '_id',
                    hidden: true,
                    xtype: 'textfield'
                },
                {
                    name: 'clazz',
                    itemId: 'clazz',
                    xtype: 'textfield',
                    hidden: true,
                    value: 'com.qpp.qris.eds.domain.dbom.material.DMU'
                },
                {
                    name: 'type',
                    itemId: 'type',
                    xtype: 'combo',
                    valueField: 'value',
                    displayField: 'display',
                    fieldLabel: i18n.getKey('type'),
                    editable: false,
                    value: 'single',
                    store: Ext.create('Ext.data.Store', {
                        fields: [
                            'value', 'display'
                        ],
                        data: [
                            {
                                value: 'single',
                                display: i18n.getKey('single')
                            },
                            {
                                value: 'multi',
                                display: i18n.getKey('multi')
                            }
                        ]
                    }),
                    listeners: {
                        change: function (field, newValue, oldValue) {
                            var connectorBySingle = field.ownerCt.getComponent('connectorBySingle');
                            var connectorByMulti = field.ownerCt.getComponent('connectorByMulti');
                            if (newValue == 'single') {
                                connectorBySingle.setVisible(true);
                                connectorBySingle.setDisabled(false);
                                connectorBySingle.getComponent('clazz').setValue('com.qpp.qris.eds.domain.dbom.material.DMUAndProcessConnector');
                                connectorByMulti.setVisible(false);
                                connectorByMulti.setDisabled(true);
                            } else {
                                connectorBySingle.setVisible(false);
                                connectorBySingle.setDisabled(true);
                                connectorByMulti.setVisible(true);
                                connectorByMulti.setDisabled(false);
                            }
                        }
                    }
                },
                {
                    xtype: 'uxfieldset',
                    itemId: 'connectorBySingle',
                    name: 'connector',
                    width: '100%',
                    defaults: {
                        margin: '10 25 5 -10',
                        LabelAlign: 'left',
                    },
                    title: "<font style= 'font-size:15px;color:green;font-weight: bold'>" + i18n.getKey('工序特征') + '</font>',
                    layout: 'vbox',
                    items: singleConfig,
                    collapsible: true,
                    border: '1 0 0 0 ',
                    collapsed: false,
                    diyGetValue: function () {
                        var me = this;
                        var data = me.getValue();
                        if (data && Ext.isEmpty(data.processDescription)) {
                            data = null;
                        }
                        return data;
                    },
                    diySetValue: function (data) {
                        var me = this;
                        var data = me.getValue();
                        if (Ext.isEmpty(data)) {
                            data = {
                                clazz: "com.qpp.qris.eds.domain.dbom.material.DMUAndProcessConnector"
                            }
                        }
                        me.setValue(data);
                    }
                },
                {
                    xtype: 'outfieldset',
                    title: i18n.getKey('等价工序特征列表'),
                    itemId: 'connectorByMulti',
                    name: 'connector',
                    width: '100%',
                    hidden: true,
                    disabled: true,
                    items: [
                        {
                            xtype: 'gridfieldwithcrudv2',
                            resourceName: i18n.getKey('process') + i18n.getKey('character'),//管理的资源名
                            itemId: 'testDateGrid',
                            width: 700,
                            allowBlank: true,
                            gridConfig: {
                                columns: [
                                    {
                                        xtype: 'rownumberer',
                                        tdCls: 'vertical-middle',
                                    },
                                    {
                                        width: 200,
                                        dataIndex: 'processDescription',
                                        text: i18n.getKey('processCharacter'),
                                        xtype: 'componentcolumn',
                                        renderer: function (value, metadata, record) {
                                            metadata.tdAttr = 'data-qtip="查看工序特征"';
                                            return {
                                                xtype: 'displayfield',
                                                value: '<a href="#")>' + value.idReference + '</a>',
                                                listeners: {
                                                    render: function (display) {
                                                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                                                        ela.on("click", function () {
                                                            JSOpen({
                                                                id: 'processcharacterdescriptionpage',
                                                                url: path + 'partials/mmaterialprocess/processcharacterdescription/main.html?_id=' + value.idReference,
                                                                title: i18n.getKey('processCharacter'),
                                                                refresh: true
                                                            });
                                                        });
                                                    }
                                                }
                                            };
                                        }
                                    },
                                    {
                                        flex: 1,
                                        dataIndex: 'connectorInputs',
                                        valueField: 'material',
                                        text: i18n.getKey('inputMaterial') + i18n.getKey('key'),
                                        lineNumber: 1,
                                        renderer: function (value, metadata) {
                                            var result = '';
                                            if (value && value.length > 0) {
                                                for (var i = 0; i < value.length; i++) {
                                                    var item = value[i];
                                                    var str = '';
                                                    var material = item.material;
                                                    var quantityDescDescription = item.quantityDescDescription;
                                                    result += '输入物料为：' + material.idReference + ',';
                                                    if (quantityDescDescription.clazz == 'com.qpp.qris.eds.domain.dbom.quantitydesc.NeglectedQuantityDescDescription') {
                                                        str = '无数量约束';
                                                        result += str + '<br>';
                                                    } else {
                                                        var matcherType = {
                                                            "EQUALS": '==',
                                                            'NOT_EQUALS': '!=',
                                                            'LESS_THAN': '<',
                                                            'LESS_EQUAL_THAN': '<='
                                                        };
                                                        var quantityDesc = quantityDescDescription.quantityDesc;
                                                        str = '该物料数量 ' + matcherType[quantityDescDescription.matcherType] + ' ' +
                                                            (quantityDesc.quantity ? quantityDesc.quantity : (quantityDesc.numerator + '/' + quantityDesc.denominator));
                                                        result += str + '<br>';
                                                    }
                                                }
                                            } else {
                                                result = '无输入物料'
                                            }
                                            return result;
                                        }
                                    },
                                ],
                                store: Ext.create('Ext.data.Store', {
                                    fields: [
                                        '_id',
                                        {
                                            name: 'clazz',
                                            type: 'string',
                                            defaultValue: 'com.qpp.qris.eds.domain.dbom.material.DMUAndProcessConnector'
                                        },
                                        {
                                            name: "processDescription",
                                            type: 'object'
                                        },
                                        {
                                            name: "connectorInputs",
                                            type: 'array'
                                        }
                                    ],
                                    data: [],
                                    proxy: {
                                        type: 'memory'
                                    }
                                }),
                            },
                            winConfig: {
                                title: i18n.getKey('产品运行时的Sku属性配置值'),
                                formConfig: {
                                    width: 750,
                                    defaults: {
                                        width: '100%'
                                    },
                                    items: singleConfig,
                                },
                            },
                            getValue: function () {
                                var me = this;
                                var result = [];
                                for (var i = 0; i < me._grid.store.getCount(); i++) {
                                    var record = me._grid.store.getAt(i);
                                    result.push(record.getData());
                                }
                                return {
                                    clazz: "com.qpp.qris.eds.domain.dbom.material.DOrConnector",
                                    subConnectors: result
                                };
                            },
                            setValue: function (data) {
                                var me = this;
                                if (data) {
                                    if (data.clazz == 'com.qpp.qris.eds.domain.dbom.material.DMUAndProcessConnector') {
                                        data = {
                                            clazz: "com.qpp.qris.eds.domain.dbom.material.DOrConnector",
                                            subConnectors: [
                                                data
                                            ]
                                        }
                                    }
                                    me.rawData = data.subConnectors;
                                    me._grid.store.proxy.data = data.subConnectors;
                                    me._grid.store.load();
                                } else {
                                    me._grid.store.proxy.data = [];
                                    me._grid.store.load();
                                }
                            },

                        }
                    ],
                    getErrors: function () {
                        return '不允许为空';
                    },
                    getFieldLabel: function () {
                        return '等价工序特征列表';
                    },
                    isValid: function () {
                        var me = this;
                        var gridField = me.items.items[0];
                        return gridField.isValid();

                    },
                    diyGetValue: function () {
                        var me = this;
                        var data = me.getValue();
                        if (data && Ext.isEmpty(data.subConnectors)) {
                            data = null;
                        }
                        return data;
                    }

                },
                {
                    xtype: 'outfieldset',
                    title: i18n.getKey('MMU') + i18n.getKey('RtObject') + i18n.getKey('character'),
                    itemId: 'rtObjectCharacters',
                    name: 'rtObjectCharacters',
                    width: '100%',
                    items: [
                        {
                            xtype: 'techrtobjectcharactergrid',
                            itemId: 'rtObjectCharacters',
                            header: false,
                            title: i18n.getKey('technology') + i18n.getKey('RtObject') + i18n.getKey('character'),
                            getValue: function () {
                                var me = this;
                                var result = [];
                                for (var i = 0; i < me.store.getCount(); i++) {
                                    var record = me.store.getAt(i);
                                    result.push(record.getData());
                                }
                                return result;
                            },
                            setValue: function (data) {
                                var me = this;
                                if (data) {
                                    me.rawData = data;
                                    me.store.proxy.data = data;
                                    me.store.load();
                                }
                            },
                        }
                    ],
                },
            ]
        },
    })
})

