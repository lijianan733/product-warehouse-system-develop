/**
 * Created by admin on 2020/7/13.
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.DSSheetsCondition", {
    extend: 'Ext.form.FieldContainer',
    alias: 'widget.sheetcondition',
    //minx:['Ext.form.field.Base'],

    fieldLabel:'',
    name:'',
    layout:{
        type: 'hbox',
        align: 'stretch '
    },
    border:false,
    data:{},

    initComponent: function () {
        var me=this;

        me.items=[
            {
                xtype:'dssheettemplate',
                name: 'preprocessTemplateNames',
                //fieldLabel: i18n.getKey('preprocessTemplateNames'),
                itemId: 'preprocessTemplateNames',
                displayField: '_id',
                valueField: '_id',
                multiSelect: true,
                allowBlank: false,
                haveReset:true,
                editable:false
            },
            {
                xtype: 'button',
                text: i18n.getKey('condition'),
                handler: function (btn) {
                    me.conditionWind(me.getComponent('comboExpression').value!='custom');
                }
            }];
        me.callParent(arguments);
    },
    conditionWind:function(readOnly){
        var me=this;
        var win = Ext.create("Ext.window.Window", {
            itemId: "conditionWind",
            title: i18n.getKey('condition'),
            modal: true,
            bodyPadding: 10,
            width:600,
            height:500,
            layout: 'fit',
            items: [
                {
                    xtype: 'textarea',
                    //fieldLabel: i18n.getKey('expression'),
                    itemId: 'txtExpression',
                    readOnly:readOnly,
                    value:me.expressions[me.getComponent('comboExpression').value],
                    allowBlank: false
                }
            ],
            bbar: ['->',
                {
                    xtype: 'button',
                    text: i18n.getKey('confirm'),
                    iconCls: 'icon_agree',
                    handler: function (btn) {
                        var wind=btn.ownerCt.ownerCt;
                        me.expressions.custom=wind.getComponent('txtExpression').getValue();
                        wind.close();
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('cancel'),
                    iconCls: 'icon_cancel',
                    handler: function (btn) {
                        btn.ownerCt.ownerCt.close();
                    }
                }]
        });
        win.show();
    },

    getValue:function(){
        var me = this;
        var comboValue = me.getComponent('comboExpression').getValue();
        return me.expressions[comboValue];
    },

    setValue:function(data){
        var me = this;
        var comboValue='custom';
        for(var key  in me.expressions){
            if(me.expressions[key]==data){
                comboValue=key;
            }
        }
        if(comboValue=='custom'){
            me.expressions['custom']=data;
        }
        me.getComponent('comboExpression').setValue(comboValue);

    }
});
