/**
 * @Description:当映射触发点，或者多映射触发点
 * 把mappingLinks字段放到attributePropertyPath属性中，
 * 单触发点时，拆出来，多映射触发点的时候不要
 * 结构单
 * attributePropertyPath
 * mappingLinks
 * 结构多
 * multiPropertyPaths
 *
 * @author nan
 * @date 2024/4/9
 */
Ext.Loader.syncRequire([
    'CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.AttributePropertyPath'
])
Ext.define('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.SingleOrMultiLaunchPoint', {
    extend: 'Ext.ux.form.field.UxFieldSet',
    alias: 'widget.single_or_multi_launch_point',
    collapsible: true,
    layout: 'auto',
    title: '映射触发点',
    productId: null,
    currentMappingId: null,//当前映射id
    style: {
        borderRadius: '10px'
    },
    multiLaunchPoint: false,//是否为多触发点
    extraButtons: {
        toggleBtn: {
            xtype: 'togglebutton',
            text: '多',
            itemId: 'switch',
            switchHandler: function () {
                var me = this;
                if (me.value) {
                    me.value = false;
                } else {
                    me.value = true;
                }
                var fieldSet = me.ownerCt.ownerCt;
                fieldSet.multiLaunchPoint = me.value;
                me.toggleBGImage();
                console.log(me.value);
                var displayInfo = me.ownerCt.getComponent('displayInfo');
                var add = me.ownerCt.getComponent('add');
                if (me.value) {
                    displayInfo.setValue('模式：多');
                    add.show();
                } else {
                    displayInfo.setValue('模式：单');
                    add.hide();
                }
                var deleteBtnArr = fieldSet.query('[itemId=deleteBtn]');
                deleteBtnArr.map(function (item, index) {
                    if (index != 0) {
                        item.setVisible(me.value);
                    }
                });
            },
            setToggleValue: function () {
                var me = this;
                var fieldSet = me.ownerCt.ownerCt;
                Ext.Msg.confirm('prompt', '是否确认切换模式?', function (selector) {
                    if (selector == 'yes') {
                        if (fieldSet.items.items.length > 1) {
                            Ext.Msg.alert('提醒', '当前有多个触发点,请保留一个，然后再切换模式');
                        } else {
                            me.switchHandler();
                        }
                    }
                })
            },
        },
        displayInfo: {
            xtype: 'displayfield',
            itemId: 'displayInfo',
            fieldStyle: {
                color: 'red',
                'font-weight': 'bold'
            },
            value: '模式：单'
        },
        addItemBtn: {
            xtype: 'button',
            itemId: 'add',
            margin: '-2 0 0 5',
            tooltip: '提示信息',
            hidden: true,
            ui: 'default-toolbar-small',
            iconCls: 'icon_add',
            text: '添加触发点',
            handler: function (btn) {
                btn.ownerCt.ownerCt.addLaunchPoint();
            }
        }
    },
    getName: function () {
        return this.name;
    },
    isValid: function () {
        var me = this;
        var isValid = true;
        return isValid;
    },
    getValue: function () {
        var me = this;
        var data = [];
        me.items.items.map(function (item) {
            data.push(item.getValue())
        });
        if (me.multiLaunchPoint) {
            //多
            var arr = [];
            var allDependsSet = {};
            var allMappingLinksSet = {};
            data.map(function (item) {
                var depends = item.depends;
                var mappingLinks = item.belongLinks;
                delete item.depends;
                delete item.belongLinks;
                depends.map(function (item) {
                    allDependsSet[item._id] = item;
                });
                mappingLinks.map(function (item) {
                    allMappingLinksSet[item._id] = item;
                });
                arr.push({
                    attributePropertyPath: item,
                    depends: depends,
                    belongLinks: mappingLinks
                })
            });
            //统计所有depend和mappingLinks
            return {
                multiPropertyPaths: arr,
                depends: Object.values(allDependsSet),
                mappingLinks: Object.values(allMappingLinksSet)
            };
        } else {
            //单
            var depends = data[0].depends;
            var mappingLinks = data[0].belongLinks;
            delete data[0].depends;
            delete data[0].belongLinks;
            return {
                attributePropertyPath: data[0],
                depends: depends,
                mappingLinks: mappingLinks
            };
        }


    },
    /**
     * 重新组建数据
     * @param data
     */
    setValue: function (data) {
        var me = this;
        var arr = [];
        if (data.attributePropertyPath) {
            //单
            var newData = Ext.clone(data.attributePropertyPath);
            newData.belongLinks = data.mappingLinks;
            newData.depends = data.depends;
            arr.push(newData);
            me.multiLaunchPoint = false;
        } else if (data.multiPropertyPaths) {
            //多
            var arr = [];
            data.multiPropertyPaths.map(function (item) {
                var newData = Ext.clone(item.attributePropertyPath);
                newData.belongLinks = item.belongLinks;
                newData.depends = item.depends;
                arr.push(newData);
            })
            me.multiLaunchPoint = true;
        }
        me.addLaunchPointArr(arr, me.multiLaunchPoint);
    },
    /**
     * 添加触发点
     */
    addLaunchPointArr: function (arr, multiLaunchPoint) {
        var me = this;
        me.suspendLayouts();
        me.removeAll();
        if (arr) {
            var componentArr = [];
            arr.map(function (item, index) {
                var data = arr[index];
                componentArr.push(me.getItemConfig(data, !multiLaunchPoint));
            });
            me.add(componentArr);
        }
        if (multiLaunchPoint) {
            //初始化是单
            var switchBtn = me.legend.getComponent('switch');
            switchBtn.switchHandler();
        }
        me.resumeLayouts();
        me.doLayout();
    },
    addLaunchPoint: function () {
        var me = this;
        me.suspendLayouts();
        me.add(me.getItemConfig(null, false));
        me.resumeLayouts();
        me.doLayout();
    },
    getItemConfig: function (data, hidden) {
        var me = this;
        return {
            xtype: 'attribute_property_path',
            name: 'attributePropertyPath',
            title: i18n.getKey('映射触发点'),
            productId: me.productId,
            currentMappingId: me.currentMappingId,
            flex: 1,
            legendItemConfig: {
                deleteBtn: {
                    hidden: hidden,
                    disabled: false,
                    handler: function () {
                        var me = this;
                        var fieldset = me.ownerCt.ownerCt;
                        var container = fieldset.ownerCt;
                        if (container.items.items.length == 1) {
                            Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('必须至少存在一个触发点'));
                        } else {
                            Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('deleteConfirm'), function (selector) {
                                if (selector == 'yes') {
                                    //触发修改事件
                                    container.remove(fieldset);
                                }
                            });
                        }
                    }
                }
            },
            listeners: {
                afterrender: function () {
                    var me = this;
                    if (data) {
                        me.setValue(data);
                    }
                }
            }
        };
    },
    initComponent: function () {
        var me = this;
        me.items = [me.getItemConfig(null, true)];
        me.callParent();
    },
});
