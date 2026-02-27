/**
 *详细页
 **/
Ext.define('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.impressionMaterial.edit', {
    extend: 'Ext.panel.Panel',


    layout: {
        type: 'vbox',
        align: 'left'
    },

    autoScroll: true,
    header: false,
    defaults: {
        width: '100%'
    },
    /*overflowX: 'hidden',
     overflowY: 'auto',*/

    /*bodyStyle: {
     padding: '10px'
     },*/
    /*bodyPadding: '0 10 20 10',*/
    /*bodyStyle :'overflow: hidden;',*/
    //padding: '0 10 0 10',
    initComponent: function () {

        var me = this;
        var editOrNew = JSGetQueryString('editOrNew');
        //me.title = i18n.getKey(me.editOrNew) + i18n.getKey('impressionMaterial')
        /*me.tbar = [{
         xtype: 'displayfield',
         fieldLabel: false,
         value: "<font style= ' color:green;font-weight: bold'>" + i18n.getKey('linkman') + '</font>'
         },{
         xtype: 'button',
         text: i18n.getKey('edit'),
         action: 'edit'
         }];*/
        /*me.dockedItems = [
            {
                xtype: 'toolbar',
                dock: 'top',
                style: 'background-color:white;',
                color: 'black',
                bodyStyle: 'border-color:white;',
                border: '0 0 0 0',
                items: [
                    {
                        xtype: 'button',
                        margin: '0 0 0 10',
                        itemId: 'button',
                        text: i18n.getKey('save'),
                        iconCls: 'icon_save',
                        handler: function () {
                            var data = me.getValue();
                            if (me.isValid()) {
                                if (me.editOrNew == 'edit') {
                                    Ext.Object.each(data, function (key, value) {
                                        me.record.set(key, value);
                                    })
                                } else {
                                    me.store.add(data);
                                }
                                me.close();
                            }
                        }
                    }
                ]

            }
        ];*/
        me.items = [
            Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.impressionMaterial.view.BaseInfo'),
            Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.subrelation.MmtBomTree',{
                mmtId: me.mmtId,
                height: 900,
                itemId: 'editpathNodes',
                //bodyStyle: 'border-top:0;border-color:white;',
                header: false,
                tbar: [
                    {
                        xtype: 'toolbar',
                        dock: 'top',
                        //style: 'background-color:silver;',
                        //color: 'black',
                        bodyStyle: 'border-color:white;',
                        border: '0 0 0 0',
                        items: [
                            {
                                xtype: 'displayfield',
                                fieldLabel: false,
                                value: "<font style= ' color:green;font-weight: bold'>" + i18n.getKey('material') + '</font>'
                            }
                        ]

                    }
                ],
                recordData: Ext.isEmpty(me.record) ? null : me.record.data.materialPath
            })
            /*,
            {//收件人信息
                xtype: 'detailsdelivery',
                height: 220
            }*/
        ];
        me.callParent(arguments);
        if(me.editOrNew == 'modify'){
            me.setValue(me.record.data);
        }
    },
    setValue: function (data) {
        var me = this;
        var baseInfo = me.getComponent('baseInfo');
        baseInfo.setValue(data);
        /*var impressionMaterialComp = me.getComponent('editpathNodes');
        impressionMaterialComp.setValue(data);*/
    },
    getValue: function (){
        var me = this;
        var result = {};
        var baseInfo = me.getComponent('baseInfo');
        var baseInfoValue = baseInfo.getValue();
        var impressionMaterialComp = me.getComponent('editpathNodes');
        var impressionMaterial = impressionMaterialComp.getValue();
        result = Ext.Object.merge(result,baseInfoValue);
        result.materialPath = impressionMaterial;
        return result;
    },
    isValid: function (){
        var me = this;
        var baseInfo = me.getComponent('baseInfo');
        var baseformVaild = baseInfo.isValid();
        var resultValue  = me.getValue();
        return baseformVaild || !Ext.isEmpty(resultValue.materialPath.paths.path);
    }


});
