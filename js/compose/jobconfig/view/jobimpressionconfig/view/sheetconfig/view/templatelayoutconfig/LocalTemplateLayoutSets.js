/**
 * Created by admin on 2020/7/9.
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.LocalTemplateLayoutSets", {
    extend: "Ext.panel.Panel",
    autoScroll: true,
    scroll: 'vertical',
    border:false,
    expandedFieldSet: null,//记录当前展开的fieldSet
    data:null,
    setValue: function (data) {
        var me = this;
        Ext.Array.each(data, function(item, index) {
            me.add(Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.DiyFieldSet',{
                itemId:'placeHolder'+(index+1),
                title:'placeHolder'+(index+1),
                collapsed: true,
                data:item,
                contentClass:'PlaceHolderConfig'
            }));
        });
    },
    getValue: function () {
        var me = this;
        var result = [];
        if (me.rendered == true) {
            me.items.items.forEach(function (item) {
                result.push(item.getValue());
            });
        } else {
            result = me.rawData;
        }
        return {"placeHolders":result};
    },
    isValid: function () {
        var me = this;
        var isValid = true;
        if (me.rendered == true) {
            me.items.items.forEach(function (item) {
                if (item.isValid() == false) {
                    isValid = false;
                }
            });
        }
        return isValid;
    },

    initComponent: function () {
        var me = this;
        var controller=Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.controller.Controller');
        me.tbar=[
            {
                xtype: 'button',
                text: i18n.getKey('batchAdd'),
                iconCls: 'icon_add',
                handler: function (el) {
                    controller.batchAddWind(me);
                }
            },
            {
                xtype: 'button',
                text: i18n.getKey('add'),
                iconCls: 'icon_add',
                handler: function (el) {
                    var newFieldSet=Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.DiyFieldSet',{
                        title:i18n.getKey('placeHolder'),
                        collapsed: false,
                        data:null,
                        contentClass:'PlaceHolderConfig'
                    });
                    me.add(newFieldSet);
                }
            }
        ];
        me.addEvents({
            "itemFieldSetExpand": true
        });
        me.listeners = {
            //记录哪个fieldSet展开了，且把其他的fieldSet收起
            itemFieldSetExpand: function (expandedFieldSet) {
                var me = this;
                if (me.expandedFieldSet) {
                    if (me.expandedFieldSet == expandedFieldSet) {

                    } else {
                        if (me.expandedFieldSet.ownerCt) {
                            me.expandedFieldSet.collapse();
                        } else {
                            me.expandedFieldSet = null;
                        }
                    }
                }
                me.expandedFieldSet = expandedFieldSet;
                me.body.setScrollTop(expandedFieldSet.getBox().top - 122);//100是当前iframe的x高度

            },
            afterrender: function (comp) {
                if (!Ext.isEmpty(comp.data)) {
                    comp.setValue(comp.data);
                }
            }
        };
        me.callParent();
    }
})
