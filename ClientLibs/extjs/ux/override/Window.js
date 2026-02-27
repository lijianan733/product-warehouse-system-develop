/**
 * Created by nan on 2019/11/27.
 * 为所有的弹窗统一设置其垂直居中,
 * 因为有些弹窗需要可以移动，这个样式是动态垂直居中
 */
Ext.define('Ext.ux.override.Window', {
    override: 'Ext.window.Window',
    /*cls: 'windowCenter',
    shadow: false// 需要注意的是该元素必须是绝对定位的,故现在没法使用该配置*/
/*
    maxHeight: 750,
*/
    initComponent:function (){
        var me =this;
        me.callParent();
        me.on('resize',function (){
            me.center();
        })
    }
});
