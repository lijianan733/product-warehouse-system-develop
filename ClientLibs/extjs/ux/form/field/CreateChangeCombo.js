/**
 * @author xiu
 * @date 2023/12/8
 */
/*例:
{
    xtype: 'createChangeCombo',
        itemId: 'createChangeCombo',
    // 内部combo的配置
    width: 430,
    defaults:{
    margin: '5 25',
},
    // combo内的组件
    comboCfg: {
        valueField: 'key',
            displayField: 'value',
            fieldLabel: i18n.getKey('component'),
            hidden: true,
            value: 'formElementComponentTemplate',
            store: {
            fields: ['key', 'value'],
                data: [
                {
                    key: 'formElementComponentTemplate',
                    value: 'formElementComponentTemplate',
                },
                {
                    key: 'buildInTemplate',
                    value: 'buildInTemplate',
                },
            ]
        }
    },
    // 所有使用的组件
    componentCfg: {
        template: {
            xtype: 'textfield',
                name: 'template',
                itemId: 'template',
                hidden: false,
                fieldLabel: i18n.getKey('template'),
        },
        isGroup: {
            xtype: 'combo',
                name: 'isGroup',
                itemId: 'isGroup',
                editable: false,
                fieldLabel: i18n.getKey('isGroup'),
                store: Ext.create('Ext.data.Store', {
                fields: ['key', 'value'],
                data: [
                    {
                        key: true,
                        value: '是'
                    },
                    {
                        key: false,
                        value: '否'
                    }
                ]
            }),
                displayField: 'value',
                valueField: 'key',
        },
        description: {
            xtype: 'textfield',
                name: 'description',
                itemId: 'description',
                hidden: false,
                fieldLabel: i18n.getKey('description'),
        },
    },
    // 每个选项需要显示的组件
    comboGather: {
        formElementComponentTemplate: {
            items: ['template', 'isGroup', 'description']
        },
        buildInTemplate: {
            items: []
        }
    }
},*/
Ext.define('Ext.ux.form.field.CreateChangeCombo', {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: 'widget.createChangeCombo',
    margin: 0,
    border: 0,
    autoScroll: true,
    comboCfg: null,
    componentCfg: null,
    defaults: {
        width: '100%',
        margin: '5 0',
        allowBlank: false,
    },
    getKeyComponentGather: function () {
        var me = this,
            result = {},
            {componentCfg, comboGather, comboCfg} = me;

        for (const i in comboGather) {
            var key = i;
            var value = comboGather[key],
                {customConfig, items} = value,
                components = [];

            items.map(itemId => {
                var component = Ext.clone(componentCfg[itemId]),
                    customConfig2 = customConfig ? customConfig[itemId] : {};
                components.push(Ext.Object.merge(component, customConfig2));
            });
            result[key] = components;

        }
        return result;
    },
    initComponent: function () {
        var me = this,
            value = me.comboCfg.value,
            componentArr = me.getKeyComponentGather();

        // 不希望被直接设置默认值 没走change事件
        delete me.comboCfg.value;

        var comboCfg = Ext.Object.merge({
            xtype: 'combo',
            name: 'changeType',
            itemId: 'changeType',
            editable: false,
            listeners: {
                change: function (combo, newValue, oldValue, eOpts) {
                    var me = this,
                        container = me.ownerCt,
                        itemNames = container.items.items.map(item => {
                            return item.itemId;
                        });

                    // 清空父容器 保留combo
                    itemNames.forEach(itemId => {
                        var comp = container.getComponent(itemId);
                        if (itemId !== combo.itemId) {
                            container.remove(comp);
                        }
                    })

                    componentArr[newValue].forEach(item => {
                        // 添加
                        container.add(item);
                    })
                },
                afterrender: function (combo) {
                    value && setTimeout(item => {
                        combo.setValue(value);
                    }, 500)
                }
            }
        }, me.comboCfg)

        me.items = Ext.Array.merge([comboCfg]);
        me.callParent();
    },
})