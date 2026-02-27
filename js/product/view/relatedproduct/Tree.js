Ext.define('CGP.product.view.relatedproduct.Tree', {
    extend: 'Ext.tree.Panel',//TreePanel提供树形结构的UI表示的树状结构数据。
                            //一个TreePanel必须绑定一个Ext.data.TreeStore。TreePanel通过columns配置，支持多列。


    rootVisible: false,      //false，隐藏根节点。

    initComponent: function() {

        var me = this,
       data = this.data;
        me.title = i18n.getKey('type');

        me.store = Ext.create('Ext.data.TreeStore', {
            root: {                 //当前store的根节点。
                expanded: true,
                children:data
            }
        });
        me.callParent(arguments);
    }
//在初始化组件模板方法是一个重要的组件的初始化步骤。
//它的目的 是要实现Ext.Component提供任何所需的构造逻辑函数每个子类的。
//首先会调用层次结构向上Ext.Component被称为此后与每个在InitComponent的方法。 
//这使得它很容易实现，如果需要的话，重载的构造函数逻辑的组件层次结构中的任何步骤。

//在InitComponent方法必须包含一个调用callParent以确保父类的在InitComponent方法是传递给
//构造函数的called. All的配置选项`被称为前在InitComponent，所以你可以简单地访问他们的this.someOption。
    

})             