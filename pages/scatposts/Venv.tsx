
import Paragraph from '../../src/components/Paragarph';
import Title from '../../src/components/Title';

function Venv() {
  return (
    <>
      <Title
        title="Python Virtual Environment"
        date="29 November 2026"
      />

      <Paragraph>
        

        <p>
          Okay, so today let's understand something really important
          in Python, which is called a <strong>Virtual Environment</strong>.
        </p>

        <p>
          First, imagine you are working on two different Python projects.
        </p>

        <p>
          Let's say Project A requires Django version 4, and Project B
          requires Django version 5.
        </p>

        <p>
          Now, if you install Django globally on your computer, you might
          face dependency conflicts because both projects require
          different versions.
        </p>

        <p>So how do we solve this problem?</p>

        <p>
          That's where Python Virtual Environments come into the picture.
        </p>

        <p>
          Basically, a virtual environment gives every Python project
          its own isolated workspace. Think of it like giving every
          project its own separate room, where it can have its own
          packages and dependencies without interfering with other projects.
        </p>

        <h2 className='text-white'>1. How Do We Create a Virtual Environment?</h2>

        <p>Let's say I have a project called <code>myproject</code>.</p>

        <p>I simply run this command:</p>

        <pre>
          <code className='text-lime-400'>python3 -m venv myproject</code>
        </pre>

        <p>Now, let me explain this command.</p>

        <ul>
          <li>
            <strong>python3:</strong> Means we're using the Python
            interpreter installed on our computer.
          </li>
          <li>
            <strong>-m:</strong> Tells Python to execute a module.
          </li>
          <li>
            <strong>venv:</strong> Is the built-in Python module
            responsible for creating virtual environments.
          </li>
          <li>
            <strong>myproject:</strong> Is the name of the directory
            where our virtual environment will be created.
          </li>
        </ul>

        <p>
          Once I execute this command, Python creates a directory
          called <code>myproject</code>.
        </p>

        <h2 className='text-white'>2. What Exactly Gets Created Inside It?</h2>

        <p>
          Inside that directory, we'll find folders like
          <code>bin</code>, <code>include</code>, <code>lib</code>,
          and a file called <code>pyvenv.cfg</code>.
        </p>

        <ul>
          <li>
            <strong>bin folder:</strong> Contains the Python executable,
            pip, and activation scripts on Linux and macOS.
          </li>
          <li>
            <strong>include folder:</strong> Contains header files
            that some Python packages might need.
          </li>
          <li>
            <strong>lib folder:</strong> Contains the packages installed
            in our environment.
          </li>
          <li>
            <strong>site-packages:</strong> This directory is particularly
            important because whenever we install a Python package
            inside our virtual environment, it gets installed here.
          </li>
          <li>
            <strong>pyvenv.cfg:</strong> Contains configuration
            information about our virtual environment.
          </li>
        </ul>

        <h2 className='text-white'>3. Is Python Installing a Completely Separate Installation?</h2>

        <p>Now, here's an interesting question.</p>

        <p>
          Is Python actually installing a completely separate Python
          installation inside this directory?
        </p>

        <p><strong>Not necessarily!</strong></p>

        <p>Let's understand this with an example.</p>

        <p>
          Suppose my computer already has Python installed at:
        </p>

        <pre>
          <code className='text-red-400'>/usr/bin/python3</code>
        </pre>

        <p>
          When I create a virtual environment, Python generally
          reuses the existing Python installation.
        </p>

        <p>
          The Python executable inside my virtual environment might
          be a symbolic link to the original executable, or it
          might be a copy.
        </p>

        <p>
          So, technically, we aren't necessarily installing another
          complete Python installation.
        </p>

        <p>But here's the interesting part.</p>

        <p>
          Even though the interpreter might be shared, the virtual
          environment has its own package installation directory.
        </p>

        <p>For example, when I execute:</p>

        <pre>
          <code className='text-lime-400'>pip install requests</code>
        </pre>

        <p>
          While working inside the virtual environment, Requests
          gets installed into that environment's
          <code>site-packages</code> directory, not the global
          Python package directory.
        </p>

        <p>And that's the main idea behind isolation.</p>

        <h2 className='text-white'>4. What Is the Purpose of the Activate File?</h2>

        <p>Now, another important thing.</p>

        <p>
          When we create a virtual environment using:
        </p>

        <pre>
          <code className='text-lime-400'>python3 -m venv myproject</code>
        </pre>

        <p>The environment is already created.</p>

        <p>
          The activate file does not create the environment.
          Instead, it simply modifies our current terminal session
          so that the terminal starts using the virtual environment's
          Python and pip executables.
        </p>

        <h3>Linux or macOS</h3>

        <pre>
          <code className='text-lime-400'>source myproject/bin/activate</code>
        </pre>

        <h3>Windows PowerShell</h3>

        <pre>
          <code className='text-lime-400'>.\myproject\Scripts\Activate.ps1</code>
        </pre>

        <p>
          After activation, you'll notice something like
          <code>(myproject)</code> appearing in your terminal.
        </p>

        <p>
          That indicates that our virtual environment is active.
        </p>

        <h2 className='text-white'>5. How Can We Verify That We're Using the Virtual Environment?</h2>

        <p>
          Before activation, if I execute:
        </p>

        <pre>
          <code>which python3</code>
        </pre>

        <p>I might get:</p>

        <pre>
          <code className='text-red-500'>/usr/bin/python3</code>
        </pre>

        <p>But after activation, if I execute:</p>

        <pre>
          <code>which python</code>
        </pre>

        <p>I might get:</p>

        <pre>
          <code className='text-red-500'>/home/user/myproject/bin/python</code>
        </pre>

        <p>See the difference?</p>

        <p>
          Before activation, the terminal uses the system Python.
          After activation, it prioritizes the Python executable
          inside our virtual environment.
        </p>

        <h2 className='text-white'>6. What Exactly Is pyvenv.cfg?</h2>

        <p>
          Now let's understand the <code>pyvenv.cfg</code> file.
        </p>

        <p>
          Inside our virtual environment, we'll find this file.
          It contains information about the original Python installation,
          the Python version, and whether globally installed packages
          can be accessed.
        </p>

        <p>One particularly important setting is:</p>

        <pre>
          <code>include-system-site-packages = false</code>
        </pre>

        <p>
          This means our virtual environment normally won't have
          access to globally installed Python packages.
        </p>

        <p>
          So our project dependencies remain isolated.
        </p>

        <h2 className='text-white'>7. Do We Need Different Python Versions Installed Before Creating Virtual Environments?</h2>

        <p>Generally, yes.</p>

        <p>
          We need an existing Python interpreter to create an environment.
        </p>

        <p>
          For example, suppose our computer has Python 3.10,
          Python 3.11, and Python 3.12.
        </p>

        <p>We can create different virtual environments using different interpreters.</p>

        <h3>For Python 3.10</h3>
        <pre><code className='text-lime-400'>python3.10 -m venv env310</code></pre>

        <h3>For Python 3.11</h3>
        <pre><code className='text-lime-400'>python3.11 -m venv env311</code></pre>

        <h3>For Python 3.12</h3>
        <pre><code className='text-lime-400'>python3.12 -m venv env312</code></pre>

        <p>
          Each environment will use the Python version with which
          it was created.
        </p>

        <p>
          However, tools like <strong>pyenv</strong> and 
          <strong> uv</strong> can also manage multiple Python installations.
          So we don't necessarily need to install every Python version
          system-wide.
        </p>

        <h2 className='text-white'>8. Does Activating a Virtual Environment Affect My Entire Computer?</h2>

        <p>No!</p>

        <p>This is another important concept.</p>

        <p>
          Activating a virtual environment mainly changes environment
          variables in our current terminal session.
        </p>

        <p>
          For example, it modifies <code>PATH</code> so that the
          virtual environment's executable directory gets priority.
        </p>

        <p>
          It also sets a variable called <code>VIRTUAL_ENV</code>,
          which identifies the active environment.
        </p>

        <p>
          It doesn't put our entire computer inside that virtual environment.
          Other terminal sessions and applications aren't automatically affected.
        </p>

        <h2 className='text-white'>9. Some Useful Commands</h2>

        <p>There are a few commands we should remember:</p>

        <ul>
          <li>
            <code className='text-lime-400'>python3 -m venv env</code> – Creates a virtual environment.
          </li>
          <li>
            <code className='text-lime-400'>source env/bin/activate</code> – Activates it on Linux/macOS.
          </li>
          <li>
            <code className='text-lime-400'>deactivate</code> – Exits the virtual environment.
          </li>
          <li>
            <code className='text-lime-400'>pip install requests</code> – Installs a package.
          </li>
          <li>
            <code className='text-lime-400'>pip list</code> – Lists installed packages.
          </li>
          <li>
            <code className='text-lime-400'>pip freeze</code> – Displays installed package versions.
          </li>
          <li>
            <code className='text-lime-400'>pip freeze &gt; requirements.txt</code> – Saves dependencies into a file.
          </li>
          <li>
            <code className='text-lime-400'>pip install -r requirements.txt</code> – Installs dependencies from that file.
          </li>
        </ul>
        
        <h2 className='text-white'>10. How Can We Share Our Python Environment with a Friend?</h2>

        <p>
          Now, let's say I've completed my Python project, and I want
          my friend to run the same project on their computer.
        </p>

        <p>
          The question is: Can I simply send them my entire virtual
          environment folder?
        </p>

        <p>
          Technically, I could, but that's generally not the
          recommended approach.
        </p>

        <p>Why?</p>

        <p>
          Because virtual environments can contain operating-system-specific
          paths, executable files, and other configurations. So, an
          environment created on my computer might not work correctly
          on my friend's computer.
        </p>

        <p>
          Instead, Python gives us a better way to share our project
          dependencies.
        </p>

        <p>
          We use something called a <strong className='text-pink-400'>requirements.txt</strong> file.
        </p>

        <p>Let's understand how.</p>

        <h3 className='text-pink-400'>Step 1: Save All Installed Packages</h3>

        <p>
          First, while my virtual environment is activated, I execute:
        </p>

        <pre>
          <code className='text-lime-400'>pip freeze &gt; requirements.txt</code>
        </pre>

        <p>What does this command do?</p>

        <p>
          It takes all the installed packages and their versions from
          my current environment and saves them into a file called
          <code>requirements.txt</code>.
        </p>

        <p>For example, the file might look something like this:</p>

        <pre>
          <code>{`Django==5.0.2
requests==2.31.0
numpy==1.26.4`}</code>
        </pre>

        <p>
          Now I can share my project folder and this
          <code>requirements.txt</code> file with my friend.
        </p>

        <h3 className='text-pink-400' >Step 2: My Friend Creates Their Own Virtual Environment</h3>

        <p>
          On my friend's computer, they first need to have a compatible
          Python interpreter.
        </p>

        <p>Then they execute:</p>

        <pre>
          <code className='text-lime-400'>python3 -m venv myproject</code>
        </pre>

        <p>
          This creates a fresh virtual environment on their computer.
        </p>

        <h3 className='text-pink-400'>Step 3: Activate the Environment</h3>

        <p>On Linux or macOS:</p>

        <pre>
          <code className='text-lime-400'>source myproject/bin/activate</code>
        </pre>

        <p>On Windows PowerShell:</p>

        <pre>
          <code className='text-lime-400'>.\myproject\Scripts\Activate.ps1</code>
        </pre>

        <h3 className='text-pink-400'>Step 4: Install the Same Dependencies</h3>

        <p>Now my friend executes:</p>

        <pre>
          <code className='text-lime-400'>pip install -r requirements.txt</code>
        </pre>

        <p>And that's it!</p>


      </Paragraph>
    </>
  );
}

export default Venv;
