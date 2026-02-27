/**
 * Created by nan on 2020/8/25.
 */
Ext.Loader.syncRequire([
    'CGP.pagecontentschemav3.view.TagsField',
    'CGP.pagecontentschemav3.view.EffectTypeField'
])
Ext.define('CGP.pagecontentschemav3.view.LayerEditForm', {
    extend: "Ext.ux.form.ErrorStrickForm",
    defaults: {
        margin: '10 25 5 25',
        width: 500,
    },
    clazzReadOnly: false,
    scrollData: {
        left: 0,
        top: 0
    },
    data: null,
    isValidForItems: true,
    initComponent: function () {
        var me = this;
        var resource = CGP.pagecontentschemav3.config.Config.resource;
        me.items = [
            {
                xtype: 'numberfield',
                name: '_id',
                itemId: '_id',
                hidden: true,
                fieldLabel: resource['_id']
            },
            {
                xtype: 'checkbox',
                itemId: 'readOnly',
                fieldLabel: resource['readOnly'],
                name: 'readOnly',
                checked: false
            },
            {
                xtype: 'numberfield',
                name: 'alpha',
                itemId: 'alpha',
                //hidden: true,
                tipInfo: '值必须是介于 0.0(完全透明) 与 1.0(不透明)之间的数字',
                fieldLabel: resource['alpha'],
                minValue: 0,
                maxValue: 1
            },
            {
                xtype: 'textfield',
                itemId: 'description',
                fieldLabel: resource['description'],
                name: 'description'
            },
            {
                xtype: 'combo',
                name: 'visible',
                itemId: 'visible',
                fieldLabel: resource['is'] + resource['show'],
                editable: false,
                valueField: 'value',
                displayField: 'display',
                value: true,
                store: {
                    xtype: 'store',
                    fields: ['value', 'display'],
                    data: [
                        {
                            value: true,
                            display: resource['true']
                        },
                        {
                            value: false,
                            display: resource['false']
                        }
                    ]
                }
            },
            {
                //标识该层的作用
                xtype: 'effect_type_field',
                allowBlank: true,
                haveReset: true,
            },
            {
                xtype: 'textfield',
                itemId: 'clazz',
                name: 'clazz',
                hidden: true,
            },
            {
                xtype: 'tags_field',
                name: 'tags',
                itemId: 'tags',
            },
            {
                xtype: 'shapeconfigfieldset',
                name: 'clipPath',
                itemId: 'clipPath',
                title: 'clipPath',
                onlySubProperty: true,
                fieldLabel: resource['clipPath'],
            },
            {
                xtype: 'numberfield',
                name: 'zIndex',
                itemId: 'zIndex',
                allowDecimals: false,
                minValue: 0,
                allowBlank: true,
                tipInfo: '该值较大的配置将叠放在该值较小的配置之上',
                fieldLabel: resource['zIndex']
            },
            {
                xtype: 'hiddenfield',
                name: 'items',
                itemId: 'items',
                diyGetValue: function () {
                    return [];
                }
            },

        ];
        me.tbar = {
            hidden: !window.enablePCSElementsDynamic,
            items: [
                {
                    xtype: 'button',
                    text: 'DyAttributeGroup设置',
                    width: 160,
                    margin: '0 5',
                    itemId: 'dyAttributeGroup',//有业务作用
                    handler: function (btn) {
                        var _id = btn.ownerCt.ownerCt.getComponent('_id').getValue();
                        var win = Ext.create('CGP.pagecontentschemav3.view.DyAttributeGroupWin', {
                            pcsContextStore: Ext.data.StoreManager.get('pcsContextStore'),
                            selectorPath: `$..[?(@._id==${_id})]`
                        });
                        win.show();
                    }
                }
            ]
        };
        me.callParent();
    }
})
