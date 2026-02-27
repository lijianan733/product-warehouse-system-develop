/**
 * Created by admin on 2020/7/9.
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.GridLayoutElementFieldSet", {
    extend: "Ext.ux.form.ErrorStrickForm",
    border: false,
    bodyStyle: 'overflow-x:hidden;overflow-y:auto',
    expandedFieldSet: null,//记录当前展开的fieldSet
    addFieldSet: function (data, index) {
        var me = this;
        var newFieldSet = me.add(Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.DiyFieldSet', {
            itemId: JSGetUUID(),
            title: 'GridLayoutElement' + (index + 1),
            collapsed: true,//初始时收缩状态
            collapsible: true,
            data: data,
            contentClass: 'GridLayoutElement'
        }));
        return newFieldSet;
    },
    setValue: function (data) {
        var me = this;
        Ext.Array.each(data, function (item, index) {
            var gridElementSet = me.addFieldSet(item, index);
            if (index == 0) {
                gridElementSet.expand();
            }
        });
    },
    getValue: function () {
        var me = this;
        var result = [];
        me.items.items.forEach(function (item) {
            if (item.rendered == true) {
                result.push(item.getValue());
            } else {
                result = item.data;
            }
        });

        return result;
    },
    isValid: function () {
        var me = this;
        var isValid = true;
        me.items.items.forEach(function (item) {
            if (item.rendered) {
                if (item.isValid() == false) {
                    isValid = false;
                }
            }
        });
        return isValid;
    },
    listeners: {
        expand: function (fieldset) {
            var form = fieldset.ownerCt;
            for (var i = 0; i < form.items.items.length; i++) {
                var item = form.items.items[i];
                if (item != fieldset && item.collapse) {
                    item.collapse();
                }
            }
        }
    },
    initComponent: function () {
        var me = this;
        me.tbar = [
            {
                xtype: 'displayfield',
                width: 170,
                value: '<font color="green" style="font-weight: bold"  >GridLayoutElementConfig</font>'
            },
            {
                xtype: 'button',
                text: i18n.getKey('add'),
                iconCls: 'icon_add',
                handler: function (el) {
                    var count = me.items.length;
                    var gridLayoutFieldSet = me.addFieldSet(null, count);
                    gridLayoutFieldSet.expand();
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
            afterLayout: function () {
                var me = this;
            }
        };
        me.callParent();
    }
})
