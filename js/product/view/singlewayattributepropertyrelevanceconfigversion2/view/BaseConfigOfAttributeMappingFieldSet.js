/**
 * Created by nan on 2019/10/25.
 * 映射基本配置
 */
Ext.Loader.syncRequire([
    'CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.config.Config',
    'CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.SingleOrMultiLaunchPoint'
])
Ext.define('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.BaseConfigOfAttributeMappingFieldSet', {
    extend: 'CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.DiyFieldSet',
    productId: null,
    requires: ['CGP.product.view.managerskuattribute.model.SkuAttribute'],
    defaults: {
        width: 400,
        margin: '5 10 5 10'
    },
    layout: {
        type: 'column',
        columns: 2
    },
    record: null,
    componentUUId: null,
    skuAttributeStore: null,
    autoScroll: true,
    mappingLinkStore: null,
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
            display: 'OriginRequire'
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
    mode: 'skuAttribute',//skuAttribute group 被影响数据是属性还是分组
    getValue: function () {
        var me = this;
        var result = {};
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.itemId == 'inSkuAttributeIds' || item.itemId == 'outSkuAttributeIds') {
                //gridComb的getValue返回是是{key:object},后来用getArrayValue
                result[item.getName()] = item.getArrayValue() || [];
            } else if (item.itemId == 'outGroups') {
                result[item.getName()] = item.getArrayValue() || [];
            } else if (item.itemId == 'launchPointManage') {
                result = Ext.Object.merge(result, item.getValue());
            } else {
                result[item.getName()] = item.getValue();
            }
        }
        console.log(result);
        return result;
    },
    //inSkuAttributeIds outSkuAttributeIds是实际存的数据,outSkuAttribute,inSkuAttribute是界面运行时需要的数据，
    //inSkuAttributeIds outSkuAttributeIds在后期保存时，转换出来
    setValue: function (data) {
        var me = this;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.itemId == 'inSkuAttributeIds' || item.itemId == 'outSkuAttributeIds') {
                //如果ids数组就拿ids的数据，没有，则拿对应的实体
                var idArr = [];
                if (data[item.itemId]) {//inSkuAttributeIds
                    idArr = data[item.itemId];
                } else if (data[item.name]) {//inSkuAttributes
                    data[item.name].map(function (skuAttr) {
                        idArr.push(skuAttr.id)
                    });
                }
                var skuAttArr = [];
                for (var j = 0; j < idArr.length; j++) {
                    try {
                        var attributeData = me.skuAttributeStore.findRecord('id', idArr[j]).getData();
                    } catch (e) {
                        var controller = Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.controller.Controller');
                        var attributeData = controller.fixAttributeError(idArr[j]);
                    }
                    skuAttArr.push(attributeData);
                }
                item.setValue(skuAttArr);
            } else if (item.itemId == 'outGroups') {
                item.setValue(data[item.name]);
            } else if (item.itemId == 'launchPointManage') {
                item.setValue(data);
            } else {
                item.setValue(data[item.name]);
            }
        }
    },
    showWindow: function (data) {
        data = data.split(',');
        var dataArr = data.map(function (item) {
            return {
                displayName: item.split(/[(,)]/)[0],//使用正则分割
                id: item.split(/[(,)]/)[1],//使用正则分割
            }
        })
        var win = Ext.create('Ext.window.Window', {
            modal: true,
            container: true,
            layout: 'fit',
            title: i18n.getKey('该映射影响的属性'),
            items: [
                {
                    xtype: 'grid',
                    width: 400,
                    height: 500,
                    autoScroll: true,
                    store: Ext.create('Ext.data.Store', {
                        fields: [
                            'displayName',
                            'id'
                        ],
                        data: dataArr
                    }),
                    columns: [
                        {
                            dataIndex: 'id',
                            text: i18n.getKey('id'),
                        },
                        {
                            dataIndex: 'displayName',
                            flex: 1,
                            text: i18n.getKey('displayName'),
                        }
                    ]
                }
            ]
        });
        win.show();
        //
//13683
        //919099
    },
    // 获取profile数据
    getAttributeProfileStore: function () {
        var me = this;
        var profileStore = Ext.data.StoreManager.get('profileStore');
        var data = [];
        profileStore.each(function (item) {
            data.push(Ext.clone(item.raw));
        });
        var mergeGroups = function (data) {
            var result = [];
            data.forEach(profile => {
                var {groups, name} = profile;
                groups.forEach(group => {
                    group.profileName = name;
                    group.profile = {
                        clazz: profile.clazz,
                        code: profile.code,
                        name: profile.name,
                        productId: profile.productId,
                        sort: profile.sort,
                        versionedAttribute: profile.versionedAttribute,
                        _id: profile._id,
                    };
                    result.push(group);
                })
            });
            return result;
        };
        var groupStore = Ext.create('Ext.data.Store', {
            storeId: 'groupStore',
            fields: [
                {
                    name: '_id',
                    type: 'string'
                },
                {
                    name: 'displayName',
                    type: 'string'
                },
                //完整profile信息
                {
                    name: 'profile',
                    type: 'object'
                },
                {
                    name: 'profileName',
                    type: 'string'
                },
                {
                    name: 'code',
                    type: 'string'
                },
                {
                    name: 'sort',
                    type: 'int'
                },
            ],
            proxy: {
                type: 'memory',
                reader: {
                    idProperty: '_id'
                }
            },
            data: mergeGroups(data)
        });
        return groupStore;
    },
    initComponent: function () {
        var me = this;
        me.depends = [];
        var leftStore = Ext.create('Ext.data.Store', {
            model: 'CGP.product.view.managerskuattribute.model.SkuAttribute',
            data: [],
            proxy: {
                type: 'memory'
            }
        });
        var rightStore = Ext.create('Ext.data.Store', {
            model: 'CGP.product.view.managerskuattribute.model.SkuAttribute',
            data: [],
            proxy: {
                type: 'memory'
            }
        });
        var productProfileAttributeStore = Ext.create('Ext.data.Store', {
            storeId: 'productProfileAttributeStore',
            proxy: {
                type: 'memory'
            },
            model: 'CGP.product.view.managerskuattribute.model.SkuAttribute',
            data: []
        });
        var productAttributeStore = Ext.data.StoreManager.get('productAttributeStore');
        for (var i = 0; i < productAttributeStore.data.items.length; i++) {
            var record = productAttributeStore.data.items[i];
            leftStore.proxy.data.push(record.getData());
            rightStore.proxy.data.push(record.getData());
            productProfileAttributeStore.proxy.data.push(record.getData());
        }
        leftStore.load();
        rightStore.load();
        //依赖中影响的属性数量大于5时，弹窗显示更多
        window.showWindow = me.showWindow;
        var output = null;
        if (me.mode == 'skuAttribute') {
            /**
             * 属性
             */
            output = {
                xtype: 'gridcombo',
                editable: false,
                allowBlank: false,
                itemId: 'outSkuAttributeIds',
                fieldLabel: i18n.getKey('被影响属性'),
                multiSelect: true,
                name: 'outSkuAttributes',
                displayField: 'attributeName',
                valueField: 'id',
                colspan: 2,
                haveReset: true,
                store: rightStore,
                matchFieldWidth: true,
                gridCfg: {
                    store: rightStore,
                    maxHeight: 280,
                    selType: 'checkboxmodel',
                    columns: [
                        {
                            dataIndex: 'attributeName',
                            flex: 1,
                            text: i18n.getKey('attributeName')
                        }
                    ]
                },
                showModifyTag: function (data) {
                    var me = this;
                    var modifyInfo = data.outSkuAttributes || {};
                    var tipInfoArr = JSBuildModifyTipInfo(modifyInfo);
                    JSFieldAddModifyInfo.apply(me, [modifyInfo, tipInfoArr]);
                },
                listeners: {
                    change: function (field, newValue, oldValue) {
                        me.fireEvent('outSkuAttributesChange', field, newValue, oldValue);
                    }
                }
            };
        } else if (me.mode == 'group') {
            /**
             * 分组
             */
            var groupStore = me.getAttributeProfileStore();
            output = {
                xtype: 'gridcombo',
                editable: false,
                allowBlank: false,
                fieldLabel: i18n.getKey('被影响分组'),
                multiSelect: true,
                name: 'outGroups',
                itemId: 'outGroups',
                displayField: 'code',
                valueField: '_id',
                colspan: 2,
                store: groupStore,
                matchFieldWidth: false,
                gridCfg: {
                    store: groupStore,
                    maxHeight: 400,
                    width: 350,
                    selType: 'checkboxmodel',
                    columns: [
                        {
                            xtype: 'auto_bread_word_column',
                            dataIndex: 'displayName',
                            flex: 1,
                            text: i18n.getKey('分组code'),
                            renderer: function (value, metaData, record) {
                                var code = record.get('code');
                                var _id = record.get('_id');
                                var profileName = record.get('profileName');
                                var str = `${code} <${_id}> (profile: ${profileName})`;
                                metaData.tdAttr = `data-qtip="${str}"`;
                                return str;
                            }
                        }
                    ]
                },
            };
        }
        me.items = [
            {
                xtype: 'textfield',
                fieldLabel: i18n.getKey('description'),
                name: 'description',
                itemId: 'description',
                allowBlank: false
            },
            {
                xtype: 'gridcombo',
                editable: false,
                allowBlank: false,
                itemId: 'inSkuAttributeIds',
                fieldLabel: i18n.getKey('输入属性'),
                multiSelect: true,
                displayField: 'attributeName',
                valueField: 'id',
                name: 'inSkuAttributes',
                store: leftStore,
                haveReset: true,
                matchFieldWidth: true,
                gridCfg: {
                    store: leftStore,
                    maxHeight: 280,
                    selType: 'checkboxmodel',
                    columns: [
                        {
                            dataIndex: 'attributeName',
                            flex: 1,
                            text: i18n.getKey('attributeName')
                        }
                    ]
                },
                showModifyTag: function (data) {
                    var me = this;
                    var modifyInfo = data.inSkuAttributeIds || {};
                    var tipInfoArr = JSBuildModifyTipInfo(modifyInfo);
                    JSFieldAddModifyInfo.apply(me, [modifyInfo, tipInfoArr]);
                },
            },
            output,
            {
                xtype: 'single_or_multi_launch_point',
                name: 'launchPointManage',
                itemId: 'launchPointManage',
                productId: me.productId,
                width: 860,
                currentMappingId: me.record ? me.record?.get('_id') : null,
                margin: '0 5 5 5',
                colspan: 2,
            }
        ];
        me.callParent();
    }
})
