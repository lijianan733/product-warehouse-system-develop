/**
 * Created by admin on 2019/12/21.
 */
Ext.define('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.AttributePropertyPath', {
    extend: 'Ext.ux.form.field.UxFieldSet',
    alias: 'widget.attribute_property_path',
    colspan: 2,
    height: 100,
    productId: null,
    margin: '5 0',
    title: i18n.getKey('attributePropertyPath'),
    defaults: {
        allowBlank: false,
        width: 250,
        margin: '5 5 0 5'
    },
    layout: {
        type: 'table',
        columns: 3
    },
    style: {
        borderRadius: '10px'
    },
    inputTypeProperty: [//选项类型的可用操作符
        {
            value: 'Value',
            display: 'Value'
        },
        {
            value: 'Enable',
            display: 'Enable'
        },
        {
            value: 'Hidden',
            display: 'Hidden'
        },
        {
            value: 'Required',
            display: 'Required'
        },
        {
            value: 'ReadOnly',
            display: 'ReadOnly'
        },
        {
            value: 'OriginValue',
            display: 'OriginValue'
        },
        {
            value: 'OriginEnable',
            display: 'OriginEnable'
        },
        {
            value: 'OriginHidden',
            display: 'OriginHidden'
        },
        {
            value: 'OriginRequire',
            display: 'OriginHidden'
        }
    ],
    optionTypeProperty: [//离散输入型的可用操作符
        {
            value: 'EnableOption',
            display: 'EnableOption'
        },
        {
            value: 'HiddenOption',
            display: 'HiddenOption'
        },
        {
            value: 'OriginEnableOption',
            display: 'OriginEnableOption'
        },
        {
            value: 'OriginHiddenOption',
            display: 'OriginHiddenOption'
        }
    ],
    currentMappingId: null,//当前映射id
    getName: function () {
        return this.name;
    },
    isValid: function () {
        var me = this;
        var items = me.items.items;
        var isValid = true;
        items.forEach(function (item) {
            if (item.rendered) {
                if (item.isValid() == false) {
                    isValid = false;
                }
            }
        });
        return isValid;
    },
    getValue: function () {
        var me = this;
        var result = {};
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.getName() == 'skuAttributeId') {
                var skuAttributeData = item.getArrayValue();
                result[item.getName()] = skuAttributeData.id;
                result['skuAttribute'] = skuAttributeData;//暂时不知道哪里用到
            } else if (item.getName() == 'entryLink') {
                if (Ext.isEmpty(item.getValue()) || Ext.Object.isEmpty(item.getValue())) {
                    //不填值
                } else {
                    result[item.getName()] = item.getArrayValue();
                }
            } else if (item.getName() == 'attributeProfile') {
                result[item.getName()] = {
                    _id: item.getValue(),
                    clazz: 'com.qpp.cgp.domain.attributeconfig.AttributeProfile'
                };
            } else if (item.getName() == 'depends' || item.getName() == 'belongLinks') {
                result[item.getName()] = item.getArrayValue();
            } else {
                result[item.getName()] = item.getValue();
            }
        }
        result.clazz = 'com.qpp.cgp.domain.attributeproperty.PropertyPathDto'
        return result
    },
    setValue: function (data) {
        var me = this;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.getName() == 'entryLink') {
                if (data[item.getName()]) {
                    item.setInitialValue([data[item.getName()]._id]);
                }
            } else if (item.getName() == 'attributeProfile') {
                item.setValue(data[item.getName()]._id);
            } else if (item.getName() == 'skuAttributeId') {
                item.store.load();
                item.setSubmitValue(data[item.getName()].toString());
            } else if (item.getName() == 'propertyName') {
                item.setValue(data[item.getName()]);
            } else if (item.getName() == 'belongLinks') {
                var ids = [];
                data['belongLinks'].forEach(function (mappingLink) {
                    ids.push(mappingLink._id)
                })
                item.setInitialValue(ids);
            } else if (item.getName() == 'depends') {
                var depends = data['depends'];
                var dependIds = [];
                for (var j = 0; j < depends.length; j++) {
                    dependIds.push(depends[j]._id);
                }
                item.setInitialValue(dependIds);
            }
        }
    },
    initComponent: function () {
        var me = this;
        var mappingLinkStore = Ext.create('CGP.product.view.mappinglink.store.MappingLinkStore', {
            pageSize: 10,
            params: {
                filter: Ext.JSON.encode([{
                    name: 'productId',
                    type: 'number',
                    value: me.productId
                }, {
                    name: 'excludeIds',
                    type: 'array',
                    value: me.record ? [me.record.getId()] : []
                }])
            }
        });
        var mappingLinkStore2 = Ext.create('CGP.product.view.mappinglink.store.MappingLinkStore', {
            pageSize: 10,
            params: {
                filter: Ext.JSON.encode([{
                    name: 'productId',
                    type: 'number',
                    value: me.productId
                }])
            }
        });
        //根据link列表查询出映射列表
        var allProductAttributeMappingStore = Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.store.AllProductAttributeMappingStore', {
            autoLoad: true,
            pageSize: 10,
            params: {
                filter: Ext.JSON.encode([
                    {
                        name: 'productId',
                        type: 'number',
                        value: me.productId
                    }, {
                        name: 'excludeIds',
                        type: 'string',
                        value: me.currentMappingId ? '[' + me.currentMappingId + ']' : '[]'
                    }
                ])
            }
        });
        me.items = [
            {
                xtype: 'combo',
                store: Ext.data.StoreManager.get('profileStore'),
                valueField: '_id',
                itemId: 'attributeProfile',
                editable: false,
                name: 'attributeProfile',
                queryMode: 'local',
                displayField: 'name',
                haveReset: true,
                allowBlank: true,
                fieldLabel: i18n.getKey('attributeProfile'),
                listeners: {
                    change: function (combo, newValue, oldValue) {
                        var skuAttributeCombo = combo.ownerCt.getComponent('skuAttributeId');
                        if (newValue) {
                            var skuAttributes = [];
                            var profileData = this.store.findRecord('_id', this.getValue()).getData();
                            for (var i = 0; i < profileData.groups.length; i++) {
                                skuAttributes = skuAttributes.concat(profileData.groups[i].attributes);
                            }
                            skuAttributeCombo.store.proxy.data = skuAttributes;
                            skuAttributeCombo.store.load();
                            skuAttributeCombo.setValue();
                        } else {
                            var skuAttributes = [];
                            for (var i = 0; i < ProductAttributeStore.getCount(); i++) {
                                skuAttributes = skuAttributes.concat(ProductAttributeStore.data.items[i].getData());
                            }
                            skuAttributeCombo.store.proxy.data = skuAttributes;
                            skuAttributeCombo.store.load();
                        }
                    }
                }
            },
            {
                xtype: 'gridcombo',
                itemId: 'skuAttributeId',
                fieldLabel: i18n.getKey('触发属性'),
                name: 'skuAttributeId',
                store: Ext.data.StoreManager.get('productProfileAttributeStore'),
                displayField: 'attributeName',
                valueField: 'id',
                editable: false,
                matchFieldWidth: false,
                allowBlank: false,
                gridCfg: {
                    store: Ext.data.StoreManager.get('productProfileAttributeStore'),
                    height: 200,
                    width: 200,
                    columns: [
                        {
                            dataIndex: 'attributeName',
                            flex: 1,
                            text: i18n.getKey('attributeName'),
                            renderer: function (value, metaData, record) {
                                metaData.tdAttr = `data-qtip="${value}"`;
                                return value;
                            }
                        }
                    ]
                },
                listeners: {
                    change: function (gridCombo, newValue, oldValue) {
                        var newValueId = Object.keys(newValue)[0];
                        var oldValueId = null;
                        if (oldValue) {
                            oldValueId = Object.keys(oldValue)[0];
                        }
                        if (newValueId == oldValueId) {
                            return;
                        }
                        var propertyCombo = gridCombo.ownerCt.getComponent('propertyName');
                        if (!Ext.Object.isEmpty(newValue)) {
                            propertyCombo.setDisabled(false);
                            propertyCombo.setFieldStyle('background-color: white');
                            propertyCombo.addCls(propertyCombo.invalidCls)
                        } else {
                            propertyCombo.setDisabled(true);
                            propertyCombo.setFieldStyle('background-color: silver');
                        }
                        if (!Ext.Object.isEmpty(newValue)) {
                            var skuAttribute = newValue[gridCombo.getSubmitValue()[0]];
                            if (skuAttribute.attribute.options.length > 0) {
                                //选项类型
                                propertyCombo.store.proxy.data = me.inputTypeProperty.concat(me.optionTypeProperty);
                            } else {
                                //输入类型
                                propertyCombo.store.proxy.data = me.inputTypeProperty;
                            }
                            propertyCombo.store.load();
                        }
                        propertyCombo.setValue();
                    }
                },
                showModifyTag: function (data) {
                    var me = this;
                    var modifyInfo = data.attributePropertyPath || {};
                    var tipInfoArr = JSBuildModifyTipInfo(modifyInfo);
                    JSFieldAddModifyInfo.apply(me, [modifyInfo, tipInfoArr]);
                },
            },
            {
                xtype: 'combo',
                name: 'propertyName',
                itemId: 'propertyName',
                store: Ext.create('Ext.data.Store', {
                    fields: ['display', 'value'],
                    data: me.optionTypeProperty.concat(me.inputTypeProperty)
                }),
                disabled: true,
                fieldStyle: 'background-color: silver',
                valueField: 'value',
                editable: false,
                displayField: 'display',
                allowBlank: false,
                fieldLabel: i18n.getKey('property')
            },
            {
                xtype: 'gridcombo',
                editable: false,
                allowBlank: false,
                itemId: 'belongLinks',
                fieldLabel: i18n.getKey('belongLinks'),
                multiSelect: true,
                name: 'belongLinks',
                displayField: 'linkName',
                valueField: '_id',
                store: mappingLinkStore,
                matchFieldWidth: false,
                valueType: 'recordData',//recordData,idReference,id为可选的值类型
                gridCfg: {
                    store: mappingLinkStore,
                    maxHeight: 280,
                    width: 350,
                    selType: 'checkboxmodel',
                    columns: [
                        {
                            dataIndex: '_id',
                            width: 100,
                            text: i18n.getKey('id')
                        },
                        {
                            dataIndex: 'linkName',
                            flex: 1,
                            text: i18n.getKey('linkName'),
                            renderer: function (value, metadata, record) {
                                metadata.tdAttr = 'data-qtip="' + value + '"';
                                return value;
                            }
                        }
                    ],
                    bbar: {
                        xtype: 'pagingtoolbar',
                        store: mappingLinkStore,
                    }
                },
                listeners: {
                    change: function (gridcombo, newValue, oldValue) {
                        //mapping 更改后，其能依赖的可选mapping列表也发生改变
                        var ids = gridcombo.getSubmitValue();
                        var fieldset = gridcombo.ownerCt;
                        var newMappingList = function () {
                            var depends = fieldset.getComponent('depends');
                            var filter = Ext.JSON.decode(depends.store.params.filter);
                            //选出链后，查询出对应链上的映射配置
                            filter[2] = {
                                name: "mappingLinkIds",
                                value: ids.toString(),
                                type: "string"
                            };
                            depends.store.params.filter = Ext.JSON.encode(filter);
                            depends.store.loadPage(1, {
                                //链上有mapping配置
                                callback: function (records) {
                                    if (records.length > 0) {
                                        depends.setDisabled(false);
                                    } else {
                                        depends.setValue();
                                        depends.setDisabled(true);
                                    }
                                }
                            });
                            var entryLink = fieldset.getComponent('entryLink');
                            if (ids.length > 0) {
                                entryLink.setDisabled(false);
                            } else {
                                entryLink.setDisabled(true);
                            }
                        };
                        newMappingList();
                    }
                },
            },
            {
                xtype: 'gridcombo',
                editable: false,
                itemId: 'depends',
                fieldLabel: i18n.getKey('depend') + i18n.getKey('的其他映射'),
                multiSelect: true,
                name: 'depends',
                tipInfo: '即该映射运行时需要用到的某些属性，是其他指定属性映射运行后的结果的值',
                disabled: true,
                haveReset: true,
                displayField: 'description',
                valueField: '_id',
                allowBlank: true,
                valueType: 'recordData',//recordData,idReference,id为可选的值类型
                store: allProductAttributeMappingStore,
                matchFieldWidth: false,
                isHiddenCheckSelected: false,
                gridCfg: {
                    store: allProductAttributeMappingStore,
                    maxHeight: 280,
                    width: 700,
                    selType: 'checkboxmodel',
                    columns: [
                        {
                            dataIndex: '_id',
                            width: 80,
                            tdCls: 'vertical-middle',
                            text: i18n.getKey('id')
                        },
                        {
                            dataIndex: 'description',
                            width: 250,
                            tdCls: 'vertical-middle',
                            text: i18n.getKey('description'),
                            renderer: function (value, metadata, record) {
                                metadata.tdAttr = 'data-qtip="' + value + '"';
                                return value;
                            }
                        },
                        {
                            dataIndex: 'outputs',
                            flex: 1,
                            tdCls: 'vertical-middle',
                            text: i18n.getKey('该映射影响的属性'),
                            renderer: function (value, metadata, record) {
                                var clazz = record.get('clazz');
                                var result = [];
                                var productAttributeStore = Ext.data.StoreManager.get('productAttributeStore');
                                if (clazz == 'com.qpp.cgp.domain.attributemapping.twoway.TwoWayProductAttributeMapping') {
                                    var attributeIds = record.get('rightSkuAttributeIds').concat(record.get('leftSkuAttributeIds'));
                                    for (var i = 0; i < attributeIds.length; i++) {
                                        var skutAttributeId = attributeIds[i];
                                        var record = productAttributeStore.findRecord('id', skutAttributeId);
                                        var name = record.get('displayName');
                                        result.push(name + '(' + skutAttributeId + ')');
                                    }
                                } else {
                                    var outPuts = record.get('outputs');
                                    var outSkuAttributeIds = record.get('outSkuAttributeIds');
                                    if (outPuts) {
                                        for (var i = 0; i < outPuts.length; i++) {
                                            var skutAttributeId = outPuts[i].propertyPath.skuAttributeId;
                                            var record = productAttributeStore.findRecord('id', skutAttributeId);
                                            var name = record.get('displayName');
                                            result.push(name + '(' + skutAttributeId + ')');
                                        }
                                    } else {
                                        for (var i = 0; i < outSkuAttributeIds.length; i++) {
                                            var skutAttributeId = outSkuAttributeIds[i];
                                            var record = productAttributeStore.findRecord('id', skutAttributeId);
                                            var name = record.get('displayName');
                                            result.push(name + '(' + skutAttributeId + ')');
                                        }
                                    }
                                }
                                metadata.tdAttr = 'data-qtip="' + result + '"';
                                var returnStr = '';
                                for (var i = 0; i < result.length; i++) {
                                    if (i <= 4) {
                                        if (i % 2 != 0) {
                                            returnStr += ' ,' + result[i] + '<br>'
                                        } else {
                                            returnStr += result[i];
                                        }
                                    } else if (i > 4) {
                                        returnStr += ', ' + new Ext.Template('<a style="font-size: initial" href="javascript:{handler}">' + 'more...' + '</a>').apply({
                                            handler: "showWindow('" + result + "')"
                                        });
                                        break;
                                    }
                                }
                                return returnStr;
                            }
                        }
                    ],
                    bbar: {
                        xtype: 'pagingtoolbar',
                        store: allProductAttributeMappingStore,
                    },
                }
            },
            {
                xtype: 'gridcombo',
                itemId: 'entryLink',
                fieldLabel: i18n.getKey('作为哪条链的入口'),
                name: 'entryLink',
                displayField: 'linkName',
                valueField: '_id',
                store: mappingLinkStore2,
                multiSelect: false,
                disabled: true,
                editable: false,
                haveReset: true,
                allowBlank: true,
                matchFieldWidth: false,
                tipInfo: '选择作为哪条链的触发起点,一次操作，只能触发一条链',
                valueType: 'recordData',
                gridCfg: {
                    store: mappingLinkStore2,
                    width: 350,
                    maxHeight: 280,
                    columns: [
                        {
                            dataIndex: '_id',
                            width: 100,
                            text: i18n.getKey('id')
                        },
                        {
                            dataIndex: 'linkName',
                            flex: 1,
                            text: i18n.getKey('linkName'),
                            renderer: function (value, metadata, record) {
                                metadata.tdAttr = 'data-qtip="' + value + '"';
                                return value;
                            }
                        }
                    ],
                    bbar: Ext.create('Ext.PagingToolbar', {
                        store: mappingLinkStore2,
                        emptyMsg: i18n.getKey('noData')
                    })
                },
                listeners: {
                    expand: function (gridCombo) {
                        var fieldSet = gridCombo.ownerCt;
                        var belongLinks = fieldSet.getComponent('belongLinks');
                        var mappingLinksIds = belongLinks.getSubmitValue();
                        gridCombo.store.proxy.extraParams = {
                            filter:
                                Ext.JSON.encode([{
                                    name: 'includeIds',
                                    type: 'string',
                                    value: '[' + mappingLinksIds.toString() + ']'
                                }])
                        };
                        gridCombo.store.load();
                    }
                }
            }
        ];
        me.callParent(arguments);
    },
    showModifyTag: function (data) {
        var me = this;
        var modifyInfo = data?.attributePropertyPath;
        var tipInfoArr = JSBuildModifyTipInfo(modifyInfo);
        JSFieldSetAddModifyInfo.apply(me, [modifyInfo, tipInfoArr]);
    },
});
